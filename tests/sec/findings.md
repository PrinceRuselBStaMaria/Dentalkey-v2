
### [SEVERITY: Low] Missing security header: strict-transport-security
- Category: Security Misconfiguration
- Where: /
- Steps to reproduce: GET http://127.0.0.1:10000/
- Evidence: 'strict-transport-security' not present
- Suggested fix (one line, don't implement): Add Strict-Transport-Security (production)

### [SEVERITY: Low] Missing security header: content-security-policy
- Category: Security Misconfiguration
- Where: /
- Steps to reproduce: GET http://127.0.0.1:10000/
- Evidence: 'content-security-policy' not present
- Suggested fix (one line, don't implement): Add Content-Security-Policy to mitigate XSS

### [SEVERITY: Info] Missing security header: referrer-policy
- Category: Security Misconfiguration
- Where: /
- Steps to reproduce: GET http://127.0.0.1:10000/
- Evidence: 'referrer-policy' not present
- Suggested fix (one line, don't implement): Add 'Referrer-Policy: strict-origin-when-cross-origin'

### [SEVERITY: Low] Cookie 'xsrf-token' missing flags: HttpOnly
- Category: Insecure Cookie Configuration
- Where: /
- Steps to reproduce: GET http://127.0.0.1:10000/ and inspect Set-Cookie
- Evidence: XSRF-TOKEN=eyJpdiI6Imhzd2tWWG1vbnh3bFBzSll3aTErWGc9PSIsInZhbHVlIjoicVNXOS9RYmIrMkNiNklYT1RPL00yWnFEMFJ6dHdDK0JkSjF4NmFVUVQxcHNUZDlFcTJYZlVXOTRxQ3VDQUZTRnB5MXgreU5McGdIdnlkQjUvQ2krb3hZaWRMN2VDL3JxNEpUWFYwaXFSZFRYRWQ2eWhnaEg2VW1HRGpucTlmenIiLCJtYWMiOiJiODk5NmYxNGIwYWI3ZWZhYzc0MGUxYzA5Y2FmMmM2OTRiZjI1MWQyODYxZTg5MDAyMTc5ZGQ4MTY0YzM5ZjQwIiwidGFnIjoiIn0%3D; expires=Fri, 04 Dec 2026 13:56:59 GMT; Max-Age=7200; path=/; samesite=lax
- Suggested fix (one line, don't implement): Set 'xsrf-token' with HttpOnly=...

### [SEVERITY: Low] Missing security header: strict-transport-security
- Category: Security Misconfiguration
- Where: /
- Steps to reproduce: GET http://127.0.0.1:10000/
- Evidence: 'strict-transport-security' not present
- Suggested fix (one line, don't implement): Add Strict-Transport-Security (production)

### [SEVERITY: Low] Missing security header: content-security-policy
- Category: Security Misconfiguration
- Where: /
- Steps to reproduce: GET http://127.0.0.1:10000/
- Evidence: 'content-security-policy' not present
- Suggested fix (one line, don't implement): Add Content-Security-Policy to mitigate XSS

### [SEVERITY: Info] Missing security header: referrer-policy
- Category: Security Misconfiguration
- Where: /
- Steps to reproduce: GET http://127.0.0.1:10000/
- Evidence: 'referrer-policy' not present
- Suggested fix (one line, don't implement): Add 'Referrer-Policy: strict-origin-when-cross-origin'

### [SEVERITY: Low] Cookie 'xsrf-token' missing flags: HttpOnly
- Category: Insecure Cookie Configuration
- Where: /
- Steps to reproduce: GET http://127.0.0.1:10000/ and inspect Set-Cookie
- Evidence: XSRF-TOKEN=eyJpdiI6IktqaEh5MkhSbmp6Nnh2cS9zK3pmNXc9PSIsInZhbHVlIjoia0pMcnB0SW5DWWVxYlc3N0ZoMVBmMEh2UWU5RzhGQXp0b3hTa0Fpb0VyTjY2NDRqUHFieUxEa0hXZDJYZWhUUjA2d2tLREk1dk9QTEM0M2JlbEtFN1lGbTVQKzdjK1BuRVRJdk5FbEhhK0N3REpwWnlJUFBqcDd2QWdxaTIxWWoiLCJtYWMiOiIwNWQ3OWFhMmRkNTczNjBjNGFmNzdmZWUzYWUwNGVhZWQ1ODJiNmU2MTYxMDBlZGJhNjA2ZDdjYTIzNTczYjgzIiwidGFnIjoiIn0%3D; expires=Sat, 05 Dec 2026 10:37:11 GMT; Max-Age=7200; path=/; samesite=lax
- Suggested fix (one line, don't implement): Set 'xsrf-token' with HttpOnly=...
