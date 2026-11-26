/**
 * Content Security Policy and security headers.
 *
 * Single source of truth: injected as a <meta> tag into the production index.html
 * and emitted as a `_headers` file (Netlify / Cloudflare Pages) by the build.
 * Kept free of imports so vite.config.ts can use it.
 *
 * Exceptions (each one documented):
 * - 'wasm-unsafe-eval': pdf.js decodes JPEG2000/JBIG2 images with WebAssembly.
 *   It allows compiling wasm only — NOT JavaScript eval.
 * - blob: in img-src/worker-src: rendered pages and generated PDFs are object URLs.
 * - data: in img-src: small inline icons/thumbnails.
 * Google Drive (Phase 6) will add its origins here explicitly, nothing broader.
 */
export const CSP_DIRECTIVES: Readonly<Record<string, readonly string[]>> = {
  'default-src': ["'self'"],
  'script-src': ["'self'", "'wasm-unsafe-eval'"],
  'style-src': ["'self'"],
  'img-src': ["'self'", 'blob:', 'data:'],
  'font-src': ["'self'"],
  'connect-src': ["'self'"],
  'worker-src': ["'self'", 'blob:'],
  'media-src': ["'self'", 'blob:'],
  'manifest-src': ["'self'"],
  'object-src': ["'none'"],
  'frame-src': ["'none'"],
  'base-uri': ["'none'"],
  'form-action': ["'none'"],
  // Header-only directives (ignored in <meta>, so kept out of it).
  'frame-ancestors': ["'none'"],
  'upgrade-insecure-requests': [],
};

const HEADER_ONLY = new Set(['frame-ancestors']);

export function buildCsp({ forMeta }: { forMeta: boolean }): string {
  return Object.entries(CSP_DIRECTIVES)
    .filter(([name]) => !(forMeta && HEADER_ONLY.has(name)))
    .map(([name, values]) => [name, ...values].join(' '))
    .join('; ');
}

export const SECURITY_HEADERS: Readonly<Record<string, string>> = {
  'Content-Security-Policy': buildCsp({ forMeta: false }),
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
  // Camera is allowed for our own origin only (Phase 5 scanner). Everything else is off.
  'Permissions-Policy':
    'camera=(self), microphone=(), geolocation=(), payment=(), usb=(), bluetooth=(), interest-cohort=()',
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains',
};

export function buildHeadersFile(): string {
  const lines = Object.entries(SECURITY_HEADERS).map(([k, v]) => `  ${k}: ${v}`);
  return `/*\n${lines.join('\n')}\n`;
}
