# E2EE protocol decisions — draft

- Prefer OpenPGP with a maintained implementation and interoperable profile.
- Do not invent cryptographic primitives or custom key exchange.
- Publish a versioned message envelope with algorithm identifiers and authenticated metadata.
- Encrypt the subject and body inside the protected payload where possible; SMTP envelope/routing metadata remains visible.
- Require verified recipient fingerprints. Display key changes prominently.
- Use per-message content encryption with authenticated encryption as specified by the chosen OpenPGP profile.
- Recovery: generate a high-entropy recovery secret client-side; derive a wrapping key using a memory-hard KDF (Argon2id with reviewed parameters); encrypt the private-key bundle client-side; upload ciphertext, salt and KDF parameters only. Provide printable/downloadable recovery material and verify it before completing setup.
- Never send recovery secrets, plaintext private keys, decrypted content, or passwords to application APIs.
- Multi-device support requires explicit device enrollment and key rotation/revocation design.
- Security review and test vectors are mandatory before enabling production E2EE.
