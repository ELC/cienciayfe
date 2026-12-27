import { execFile } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import process from "node:process";

import { openCache } from "./cache.mjs";
import { fetchedText, isStatic } from "./fetch.mjs";
import { pageText } from "./text.mjs";

const chrome =
  process.env.CHROME ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

function dumpDom(url, profile) {
  const args = [
    "--headless=new",
    "--disable-gpu",
    // The proxy translates only what's on screen, so show the whole page.
    "--window-size=1280,100000",
    `--user-data-dir=${profile}`,
    "--virtual-time-budget=20000",
    "--dump-dom",
    url,
  ];
  const options = { maxBuffer: 128 * 1024 * 1024, timeout: 90_000 };
  return new Promise((resolve) => {
    execFile(chrome, args, options, (error, stdout) => {
      resolve(error ? "" : stdout);
    });
  });
}

async function renderOnce(url) {
  const profile = await mkdtemp(path.join(tmpdir(), "quotes-"));
  try {
    return pageText(await dumpDom(url, profile));
  } finally {
    await rm(profile, { recursive: true, force: true });
  }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const PAUSE_MS = 4000;
const BLOCKED_WAIT_MS = 90_000;
const blocked = /unusual traffic from your computer network/i;
/** Error pages from the network or the proxy, never worth caching. */
const failure = new RegExp(
  [
    "TLS validation error",
    "blocked by your organization",
    "503 Service Unavailable",
    "Too many requests",
    "Demasiadas solicitudes",
    "Can't translate this page",
  ].join("|"),
  "i",
);
const failed = (text) => failure.test(text.slice(0, 1000));
const pages = await openCache("pages");

/** While Google blocks the proxy, `--cached` uses pages rendered before. */
const cachedOnly = process.argv.includes("--cached");

export function isTranslated(url) {
  return new URL(url).hostname.endsWith(".translate.goog");
}

/** Retries while Google shows its captcha page; `""` if it never lets up. */
async function renderPatiently(url, log) {
  for (let attempt = 1; attempt <= 5; attempt++) {
    const text = await renderOnce(url);
    await sleep(PAUSE_MS);
    if (!blocked.test(text)) {
      return failed(text) ? "" : text;
    }
    log(`blocked by Google; waiting before retry ${attempt}`);
    await sleep(BLOCKED_WAIT_MS * attempt);
  }
  return "";
}

/**
 * Renders `url` in headless Chrome, scripts included, and returns its text;
 * plain `http://` pages and PDFs are fetched directly instead.
 * Call it one page at a time: Google blocks bursts with a captcha page.
 */
export async function renderedText(url, log) {
  const stored = pages.get(url);
  const cached = stored !== undefined && !failed(stored) ? stored : undefined;
  if (cached !== undefined || (cachedOnly && isTranslated(url))) {
    return cached ?? "";
  }
  const text = isStatic(url)
    ? await fetchedText(url)
    : await renderPatiently(url, log);
  if (text.length > 0) await pages.set(url, text);
  return text;
}

/** Forgets a rendering, e.g. one Google left untranslated, to retry it. */
export async function forget(url) {
  await pages.delete(url);
}
