import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { GeistSans } from "geist/font/sans";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "FileSure clone (student demo)",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.className}>
      <body>
        <p className="note">
          Student demo, not affiliated with FileSure. All data is fictional.
        </p>
        <Header />
        {children}
        <footer>
          <div>
            <b className="logo">FILESURE</b>
            <p>Instant access to business intelligence</p>
          </div>
          <div>
            <b>Free Tools</b>
            <p>
              <Link href="/tools/cin-checker">CIN &amp; LLPIN Checker</Link>
            </p>
          </div>
          <div>
            <b>Search</b>
            <p>
              <Link href="/search">Company search</Link>
              <br />
              <Link href="/search?tab=directors">Director search</Link>
            </p>
          </div>
          <div>
            <b>About this demo</b>
            <p>Built by Hitansh as a student project.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
