const endpoint = "https://translate.googleapis.com/translate_a/single";

/** Google Translate's keyless endpoint: the translation and detected source. */
export async function translate(text, to, from = "auto") {
  const params = new URLSearchParams([
    ["client", "gtx"],
    ["sl", from],
    ["tl", to],
    ["dt", "t"],
    ["q", text],
  ]);
  for (let attempt = 1; ; attempt++) {
    const response = await fetch(`${endpoint}?${params}`);
    if (response.ok) {
      const body = await response.json();
      const translated = body[0].map((segment) => segment[0]).join("");
      return { text: translated, source: body[2] };
    }
    if (attempt === 4) {
      throw new Error(`Google Translate: HTTP ${response.status}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 2000 * attempt));
  }
}
