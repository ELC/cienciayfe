# Translated Quotes link through Google Translate

Status: proposed, pending a check that text fragments highlight on proxied pages
in Chrome and Safari.

A Quote is highlighted on its source with a text fragment (`#:~:text=`), which
only matches the source's exact words. When the reader's language differs from
the Reference's, the link points to Google Translate's proxy of the source
(`<host>.translate.goog/...?_x_tr_sl=<from>&_x_tr_tl=<to>`) with a fragment of
the Quote's translation, and the canonical URL stays in the data. The stored
translation is Google's own output copied from that proxied page, not a human
translation, because any other wording wouldn't match and wouldn't highlight.

## Considered Options

- **Human translation shown next to the Quote, linking to the canonical
  source**: better wording, but the reader lands on a page they can't read.
- **Translating Quotes with the Cloud Translation API at build time**: needs an
  API key in the build, and its output can drift from what the page proxy
  renders, breaking the highlight.

## Consequences

- Translated Quotes are never edited by hand.
- Sources the proxy can't serve (PDFs, Google Books) fall back to the canonical
  URL with the original Quote highlighted.
- If the check fails, every Reference uses that fallback.
