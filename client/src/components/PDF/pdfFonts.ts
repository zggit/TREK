// Self-hosted webfont with broad Unicode coverage (Latin, Cyrillic, Greek,
// Chinese [Simplified + Traditional], Japanese kana/kanji, Korean Hangul) so the
// PDF/print export renders non-Latin text and works offline (no Google Fonts dep).
// Noto Sans CJK SC is SIL OFL 1.1 — see client/public/fonts/OFL.txt.

export const PDF_FALLBACK_FAMILY = "'Noto Sans CJK SC'"

/** `@font-face` CSS for the self-hosted fallback font. Pass window.location.origin
 *  so the URL is absolute + same-origin (served from client/public/fonts →
 *  /fonts/... in dev and prod). As a CSS @font-face fetch it is governed by CSP
 *  `font-src` (already `'self'` in this app), so no CSP change is needed. */
export function pdfFontFaceCss(origin: string): string {
  return `@font-face{font-family:'Noto Sans CJK SC';font-style:normal;font-weight:normal;font-display:swap;src:url('${origin}/fonts/NotoSansCJKsc-Regular.woff2') format('woff2');}`
}
