import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Indian COD & RTO Profit Calculator | Margin Drops",
  description:
    "Calculate Indian cash-on-delivery profit after ad spend, forward shipping, and RTO costs. Explore manually verified product dossiers from Margin Drops.",
  icons: {
    icon: [{ url: "/favicon.svg?v=3", type: "image/svg+xml" }],
    shortcut: "/favicon.svg?v=3",
    apple: "/favicon.svg?v=3",
  },
  keywords: [
    "Indian COD profit calculator",
    "RTO calculator India",
    "cash on delivery dropshipping India",
    "COD product research",
    "Margin Drops",
  ],
  openGraph: {
    title: "Indian COD & RTO Profit Calculator | Margin Drops",
    description:
      "See product profit after Indian COD delivery costs, ad spend, and return-to-origin risk.",
    siteName: "Margin Drops",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Indian COD & RTO Profit Calculator | Margin Drops",
    description:
      "Calculate Indian COD profit after ad spend, shipping, and RTO costs.",
  },
};

export const viewport: Viewport = { themeColor: "#F8FAFC" };

const initializeTheme = `try {
  if (localStorage.getItem("margindrops-theme") === "dark") {
    document.documentElement.classList.add("dark");
  }
} catch {}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${plusJakartaSans.variable} ${jetBrainsMono.variable} h-full antialiased`}>
      <head>
        <script id="margindrops-theme" dangerouslySetInnerHTML={{ __html: initializeTheme }} />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
