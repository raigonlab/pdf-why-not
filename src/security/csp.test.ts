import { buildCsp, buildHeadersFile, CSP_DIRECTIVES } from './csp';

describe('Content Security Policy', () => {
  const header = buildCsp({ forMeta: false });

  it('never allows JavaScript eval or inline scripts', () => {
    const scriptSrc = CSP_DIRECTIVES['script-src'] ?? [];
    expect(scriptSrc).not.toContain("'unsafe-eval'");
    expect(scriptSrc).not.toContain("'unsafe-inline'");
    expect(header).not.toMatch(/'unsafe-eval'|'unsafe-inline'/);
  });

  it('blocks plugins, framing and base-tag hijacking', () => {
    expect(header).toContain("object-src 'none'");
    expect(header).toContain("frame-ancestors 'none'");
    expect(header).toContain("base-uri 'none'");
  });

  it('only allows our own origin for network access', () => {
    expect(CSP_DIRECTIVES['connect-src']).toEqual(["'self'"]);
    expect(header).not.toMatch(/https?:\/\//);
    expect(header).not.toContain('*');
  });

  it('omits header-only directives from the meta tag', () => {
    expect(buildCsp({ forMeta: true })).not.toContain('frame-ancestors');
  });

  it('emits a _headers file for static hosts', () => {
    const file = buildHeadersFile();
    expect(file.startsWith('/*\n')).toBe(true);
    expect(file).toContain('Content-Security-Policy:');
    expect(file).toContain('X-Content-Type-Options: nosniff');
  });
});
