# Threat model (initial)

## Assets
- Message plaintext and attachments
- Private signing/encryption keys
- Recovery secret and encrypted key backup
- Account credentials and session tokens
- Public-key identity/fingerprint records

## Trust boundaries
1. Browser/device: trusted only while uncompromised; plaintext and private keys exist here.
2. IRAQ MAIL application/API: untrusted for E2EE plaintext and private keys.
3. Mail transport and external providers: may observe routing metadata and unencrypted mail.
4. Recipient device: must protect its own private key and screen/content.

## Required controls
- E2EE encryption and decryption happen client-side only.
- Verify recipient public-key fingerprints; warn on key changes.
- Fail closed when recipient key is missing, invalid or unverified.
- Encrypt attachments before upload.
- Keep recovery secret off server; store ciphertext backup only.
- Rate-limit login and key operations; use MFA and secure sessions.
- Sanitize/render email as inert text by default; isolate remote content and block tracking pixels by default.
- Local security checks must not upload message contents or file bytes to third-party scanners.
- Avoid logging message bodies, subjects, tokens, keys, or attachment contents.

## Known limitations
- SMTP routing requires visible envelope addresses and server metadata.
- Conventional email headers expose sender/recipient and often subject.
- E2EE does not protect a compromised endpoint, screenshots, clipboard, or recipient forwarding.
- Local heuristic scanning is not a guarantee that an attachment is safe.
- This document is not a completed security audit. Obtain independent review before public launch.
