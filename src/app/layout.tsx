import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { connection } from "next/server";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Epeos — The foundation for a connected enterprise",
    template: "%s | Epeos",
  },
  description:
    "Connect fragmented systems, model your business, and give your teams and AI a governed foundation to work from. Meet Epeos, your enterprise data foundry.",
  applicationName: "Epeos",
  openGraph: {
    title: "Epeos — From complexity to clarity",
    description: "Your data. Connected to your business.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Epeos — From complexity to clarity",
    description: "A governed foundation for your enterprise data.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#f8f9f6" };

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // A fresh render allows Next.js to apply the per-request CSP nonce to its scripts.
  await connection();
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: `window.omnisend=window.omnisend||[];omnisend.push(["brandID","6b23af9cb034634a80bed48b"]);omnisend.push(["track","$pageViewed"]);!function(){var e=document.createElement("script");e.type="text/javascript",e.async=!0,e.src="https://omnisnippet1.com/inshop/launcher-v2.js";var t=document.getElementsByTagName("script")[0];t.parentNode.insertBefore(e,t)}();`,
          }}
        />
      </body>
    </html>
  );
}
