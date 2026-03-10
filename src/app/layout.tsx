import type { Metadata } from "next"; import { Inter } from "next/font/google"; import "./globals.css";
const inter = Inter({ subsets: ["latin"] });
export const metadata: Metadata = {
  title: { default: "Instagram Content Calendar — Free Templates (2026)", template: "%s | Instagram Content Calendar" },
  description: "Free Instagram content calendar templates for 2026: monthly planners, posting schedules, caption templates and hashtag strategies to grow your account faster.",
  metadataBase: new URL("https://instagramcontentcalendar.com"),
  openGraph: { siteName: "Instagram Content Calendar", type: "website" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className={inter.className}>{children}</body></html>);
}
