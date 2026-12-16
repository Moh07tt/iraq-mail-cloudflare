export type LocalFinding = {
  kind: "suspicious-url" | "dangerous-extension" | "oversized-attachment" | "untrusted-sender";
  severity: "info" | "warning" | "high";
  detail: string;
};

/**
 * Minimal local-only starter checks. This is not antivirus and cannot
 * establish that a file or message is safe. Never auto-open attachments.
 */
const blockedExtensions = new Set([".exe", ".scr", ".js", ".vbs", ".bat", ".cmd", ".ps1", ".hta"]);

export function inspectAttachmentName(filename: string, sizeBytes: number): LocalFinding[] {
  const lower = filename.toLowerCase();
  const findings: LocalFinding[] = [];
  for (const ext of blockedExtensions) {
    if (lower.endsWith(ext)) findings.push({kind:"dangerous-extension", severity:"high", detail:`Potentially executable attachment: ${ext}`});
  }
  if (sizeBytes > 25 * 1024 * 1024) findings.push({kind:"oversized-attachment", severity:"warning", detail:"Attachment exceeds the starter's 25 MiB review threshold."});
  return findings;
}

export function inspectUrl(raw: string): LocalFinding[] {
  const findings: LocalFinding[] = [];
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") findings.push({kind:"suspicious-url", severity:"high", detail:"Unexpected URL scheme."});
    if (url.username || url.password) findings.push({kind:"suspicious-url", severity:"high", detail:"URL contains embedded credentials."});
    if (url.hostname.includes("xn--")) findings.push({kind:"suspicious-url", severity:"warning", detail:"Internationalized domain; verify the displayed domain carefully."});
  } catch {
    findings.push({kind:"suspicious-url", severity:"warning", detail:"Could not parse URL."});
  }
  return findings;
}
