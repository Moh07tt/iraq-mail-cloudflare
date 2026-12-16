# Real Internet mail delivery checklist

A functioning mail product needs more than a web app:
- A domain and DNS access.
- MX records pointing to the mail server.
- SPF, DKIM and DMARC.
- Static IP with PTR/rDNS matching the mail hostname.
- SMTP submission authentication and rate limits.
- IMAP access with TLS and secure credential handling.
- Abuse desk, bounce handling, feedback loops and blocklist monitoring.
- Deliverability testing to Gmail, Outlook and Yahoo.
- Storage quotas, backups, retention/deletion, monitoring and incident response.

Do not claim Gmail/Outlook interoperability until end-to-end delivery and reply tests pass.
