import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "IRAQ MAIL — بريدك بهويتك", description: "منصة بريد إلكتروني تضع الخصوصية والأمان أولاً." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
