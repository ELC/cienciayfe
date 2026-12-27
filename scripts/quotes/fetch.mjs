import { execFile } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { pageText } from "./text.mjs";

const extractPdf =
  "import sys, pypdf\n" +
  "reader = pypdf.PdfReader(sys.argv[1])\n" +
  "print(' '.join(page.extract_text() or '' for page in reader.pages))";

/** Headless Chrome shows PDFs in a viewer and upgrades `http://` to HTTPS. */
export function isStatic(url) {
  return (
    url.startsWith("http://") || /\.pdf($|[?#])|arxiv\.org\/pdf\//.test(url)
  );
}

/** PDF text through Python's `pypdf`, the only extractor this script needs. */
async function pdfText(bytes) {
  const folder = await mkdtemp(path.join(tmpdir(), "quotes-pdf-"));
  const file = path.join(folder, "source.pdf");
  try {
    await writeFile(file, bytes);
    const options = { maxBuffer: 64 * 1024 * 1024, timeout: 120_000 };
    return await new Promise((resolve) => {
      execFile("python3", ["-c", extractPdf, file], options, (error, out) => {
        resolve(
          error ? "" : out.replace(/-\n(?=\p{Ll})/gu, "").replace(/\s+/g, " "),
        );
      });
    });
  } finally {
    await rm(folder, { recursive: true, force: true });
  }
}

function charsetOf(type, bytes) {
  const declared = /charset=["']?([\w-]+)/i.exec(type);
  const head = new TextDecoder("latin1").decode(bytes.subarray(0, 4096));
  const meta = /<meta[^>]+charset=["']?([\w-]+)/i.exec(head);
  return (declared ?? meta)?.[1] ?? "utf-8";
}

/** The source's text, fetched without a browser. */
export async function fetchedText(url) {
  const response = await fetch(url, { redirect: "follow" });
  if (!response.ok) {
    return "";
  }
  const type = response.headers.get("content-type") ?? "";
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.subarray(0, 5).toString("latin1") === "%PDF-") {
    return pdfText(bytes);
  }
  return pageText(new TextDecoder(charsetOf(type, bytes)).decode(bytes));
}
