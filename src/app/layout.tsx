import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { HiOutlineDocumentText, HiOutlineEnvelope, HiOutlineSquares2X2 } from "react-icons/hi2";
import { Header } from "@/components/Header";
import { SITE_URL, person } from "@/data/site";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", preload: false });

const title = `${person.name} | ${person.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${person.name}` },
  description: person.summary,
  authors: [{ name: person.name, url: SITE_URL }],
  openGraph: { type: "website", siteName: person.name, title, description: person.summary, url: "/" },
  twitter: { card: "summary_large_image", title, description: person.summary },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07090f" },
    { media: "(prefers-color-scheme: light)", color: "#f5f6fa" },
  ],
};

// Runs before paint so the saved theme does not flash.
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t})()`;

// Netlify adds a comment and a newline to <head>. React would fail to hydrate and reset the saved theme.
const headCleanupScript = `document.head.childNodes.forEach(function(n){if(n.nodeType===8||(n.nodeType===3&&!n.textContent.trim()))n.remove()})`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${mono.variable}`} data-theme="dark" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: constant string, no user input */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: constant string, no user input */}
        <script dangerouslySetInnerHTML={{ __html: headCleanupScript }} />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <footer className="footer">
          <div className="wrap footer-row">
            <span>
              © {new Date().getFullYear()} {person.name}
            </span>
            <span className="footer-links">
              <a href={`mailto:${person.email}`} aria-label="Email">
                <HiOutlineEnvelope aria-hidden />
              </a>
              <a href={person.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <FaGithub aria-hidden />
              </a>
              <a href={person.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FaLinkedin aria-hidden />
              </a>
            </span>
          </div>
        </footer>
        <nav className="dock" aria-label="Shortcuts">
          <Link href="/#work">
            <HiOutlineSquares2X2 aria-hidden /> Work
          </Link>
          <Link href="/#cv">
            <HiOutlineDocumentText aria-hidden /> CV
          </Link>
          <a href={`mailto:${person.email}`}>
            <HiOutlineEnvelope aria-hidden /> Email
          </a>
        </nav>
      </body>
    </html>
  );
}
