import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { brand } from "@/lib/config";
import { NotificationProvider } from "@/components/notifications";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: {
    default: "Propingo | WhatsApp Business API Platform",
    template: "%s | Propingo",
  },
  description:
    "Manage WhatsApp conversations, campaigns, contacts and chatbot automation from one Propingo team inbox.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Propingo | WhatsApp Business API Platform",
    description: "WhatsApp marketing software and team inbox built for growing businesses.",
    url: brand.url,
    siteName: "Propingo",
  },
  twitter: {
    card: "summary_large_image",
    title: "Propingo | WhatsApp Business API Platform",
    description: "WhatsApp marketing software and team inbox built for growing businesses.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>
        <NotificationProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": `${brand.url}/#organization`,
                  name: "Propingo",
                  url: brand.url,
                  logo: `${brand.url}/brand/logo-black.png`,
                },
                {
                  "@type": "WebSite",
                  "@id": `${brand.url}/#website`,
                  url: brand.url,
                  name: "Propingo",
                  publisher: { "@id": `${brand.url}/#organization` },
                },
                {
                  "@type": "SoftwareApplication",
                  name: "Propingo",
                  applicationCategory: "BusinessApplication",
                  operatingSystem: "Web",
                  description: "WhatsApp Business API platform with team inbox, campaigns and chatbot automation.",
                  offers: { "@type": "Offer", priceCurrency: "INR", price: "999", url: `${brand.url}/pricing` },
                },
              ],
            }),
          }}
        />
        <Header />
        {children}
        <Footer />
        </NotificationProvider>
      </body>
    </html>
  );
}
