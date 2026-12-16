# IRAQ MAIL — starter architecture

Open-source core with optional paid hosting and enterprise services. The working name is provisional.

## What this starter is
A repository-ready foundation and security design, **not a production mail service**. It does not yet send or receive Internet email, and the encryption module intentionally fails closed until reviewed implementation and interoperability tests are added.

## Product decisions
- Optional end-to-end encryption (E2EE), selected per message.
- Recovery through a user-held recovery secret protecting an encrypted private-key backup.
- Message/link/attachment security analysis runs locally on the user's device.
- Open-source core; paid hosted service, extra storage, custom domains and enterprise administration can be separate offerings.

## Architecture
- `apps/web`: Next.js + TypeScript user interface.
- `packages/crypto-core`: client-only cryptography boundary; no private keys on the server.
- `packages/local-security`: local inspection boundary.
- `database`: PostgreSQL/Supabase starter schema with RLS.
- `docs`: threat model, protocol decisions and deployment notes.

## Important interoperability boundary
E2EE works only when the recipient has a verified compatible public key and can decrypt the message. Ordinary email to Gmail/Outlook users is not automatically E2EE. SMTP/TLS protects transport, not mailbox contents at rest. Subject lines and routing metadata may remain visible to mail infrastructure unless a separately designed encrypted envelope is used.

## Local development
Requires Node.js 20+ and pnpm.

```bash
pnpm install
pnpm --filter web dev
```

Copy `.env.example` to `.env.local` and fill values only when you connect a Supabase project. Never commit secrets.

## Before public beta
1. Complete OpenPGP implementation using a maintained audited library and pin exact versions.
2. Add key verification / fingerprint comparison and multi-device enrollment.
3. Implement encrypted backup recovery and recovery drills.
4. Add safe MIME parsing, attachment quarantine UX, phishing heuristics and file-size limits.
5. Deploy a real mail server with MX, SPF, DKIM, DMARC, PTR/rDNS, TLS, abuse handling and deliverability monitoring.
6. Complete independent security review and penetration testing.
7. Publish a privacy policy, retention schedule, abuse policy and incident-response plan.

## License
MIT for the starter code. Third-party dependencies retain their own licenses.

## Cloudflare Pages
Connected project: `iraq-mail` on the `main` branch. Static output directory: `apps/web/out`.
