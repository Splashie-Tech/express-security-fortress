# Security Policy & Threat Model

## Threat Modeling

| Threat Vector | Mitigation Strategy | Implementation Layer |
| :--- | :--- | :--- |
| **Brute-Force / Credential Stuffing** | Strict rate limits (5 requests / 15 mins) on `/login` and `/password-reset`. | `express-rate-limit` |
| **Cross-Origin Information Leakage** | Explicit domain whitelisting, zero wildcards allowed. | `cors` middleware |
| **XSS / Clickjacking / Sniffing** | Uniform HTTP response headers restricting script environments and execution contexts. | `helmet` (CSP, frameguard, HSTS) |
| **NoSQL / SQL Injection via Payloads** | Schema-enforced primitive validation matching explicit types before execution paths. | `Zod` Validation Engine |
| **Secret Exfiltration / Misconfiguration**| Fail-fast startup checks checking schema definitions of structural system parameters. | `zod` schema initialization |