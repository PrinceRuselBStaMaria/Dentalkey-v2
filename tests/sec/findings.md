
### [SEVERITY: Low] Missing security header: strict-transport-security
- Category: Security Misconfiguration
- Where: /
- Steps to reproduce: GET http://0.0.0.0:10000/
- Evidence: 'strict-transport-security' not present
- Suggested fix (one line, don't implement): Add Strict-Transport-Security (production)

### [SEVERITY: Low] Missing security header: content-security-policy
- Category: Security Misconfiguration
- Where: /
- Steps to reproduce: GET http://0.0.0.0:10000/
- Evidence: 'content-security-policy' not present
- Suggested fix (one line, don't implement): Add Content-Security-Policy to mitigate XSS

### [SEVERITY: Info] Missing security header: referrer-policy
- Category: Security Misconfiguration
- Where: /
- Steps to reproduce: GET http://0.0.0.0:10000/
- Evidence: 'referrer-policy' not present
- Suggested fix (one line, don't implement): Add 'Referrer-Policy: strict-origin-when-cross-origin'

### [SEVERITY: Low] Cookie 'xsrf-token' missing flags: HttpOnly
- Category: Insecure Cookie Configuration
- Where: /
- Steps to reproduce: GET http://0.0.0.0:10000/ and inspect Set-Cookie
- Evidence: XSRF-TOKEN=eyJpdiI6IkRYUlBCbnl0UVlBYVQ1bnFGM2NnRFE9PSIsInZhbHVlIjoiSnZwUVBaVkNtQmJxdys4VHpWeGlrT21TdWh3VkhqbXQ3T3pnNElRaGcxTm5WaVkxVlNSaklhQlUxN3N0RXo0c0xzb0dzN0NjT3V4RUlIeXN4Z0J4QTBLMkNYMkxHaHpIb3NldzBtTnFPVml1bzJZL3N1d0JRRjZGaE5jQmlKZUsiLCJtYWMiOiI2NjYyMDZhMGUxMmUzYTAyZmJmZmYyZmM2MjQ5MjMzZGRlZjQ0MDBlNWIzNTQxZDI5M2JhMGI0MTYwMDEzNzhjIiwidGFnIjoiIn0%3D; expires=Sat, 05 Dec 2026 13:30:23 GMT; Max-Age=7200; path=/; samesite=lax
- Suggested fix (one line, don't implement): Set 'xsrf-token' with HttpOnly=...

### [SEVERITY: Low] Missing security header: strict-transport-security
- Category: Security Misconfiguration
- Where: /
- Steps to reproduce: GET http://0.0.0.0:10000/
- Evidence: 'strict-transport-security' not present
- Suggested fix (one line, don't implement): Add Strict-Transport-Security (production)

### [SEVERITY: Low] Missing security header: content-security-policy
- Category: Security Misconfiguration
- Where: /
- Steps to reproduce: GET http://0.0.0.0:10000/
- Evidence: 'content-security-policy' not present
- Suggested fix (one line, don't implement): Add Content-Security-Policy to mitigate XSS

### [SEVERITY: Info] Missing security header: referrer-policy
- Category: Security Misconfiguration
- Where: /
- Steps to reproduce: GET http://0.0.0.0:10000/
- Evidence: 'referrer-policy' not present
- Suggested fix (one line, don't implement): Add 'Referrer-Policy: strict-origin-when-cross-origin'

### [SEVERITY: Low] Cookie 'xsrf-token' missing flags: HttpOnly
- Category: Insecure Cookie Configuration
- Where: /
- Steps to reproduce: GET http://0.0.0.0:10000/ and inspect Set-Cookie
- Evidence: XSRF-TOKEN=eyJpdiI6InFZbyswZm5YeHhIbExMdjMxbm1Gb1E9PSIsInZhbHVlIjoiMzRkNGpvRk5ydnVSYmsveUlYU1hYcWIwdUhIeloyMjZnWklzV3R0VS9lVFV6Yk5oTGY5c21Qb3ZKN1hOZ2tGNVVxMkZBYm8vQVI4UkI2YVdTcnB0azZxcTd4YzNkcGRGUEQyUVIzL2NoaTBPVnhEVXNqaVplVjRsUzJtaHoyOS8iLCJtYWMiOiJmODc2NThmNGE3N2MyYTcyMzIxYWQwN2FmYzdlMjhhMjZmZGVmMzY1NTFjYzgyYTkzMjBhYTJlMzkxNzMzMWM5IiwidGFnIjoiIn0%3D; expires=Sat, 05 Dec 2026 13:30:40 GMT; Max-Age=7200; path=/; samesite=lax
- Suggested fix (one line, don't implement): Set 'xsrf-token' with HttpOnly=...
