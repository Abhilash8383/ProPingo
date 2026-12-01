import { brand, plans } from "@/lib/config";

export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${brand.url}/#organization`,
        name: "Propingo",
        legalName: "Prominds Digital Pvt Ltd",
        url: `${brand.url}/`,
        email: "hello@prominds.digital",
        logo: {
          "@type": "ImageObject",
          url: `${brand.url}/icon-512.png`,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "A-141, 2nd Floor, Saheed Nagar",
          addressLocality: "Bhubaneswar",
          addressRegion: "Odisha",
          addressCountry: "IN",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "hello@prominds.digital",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${brand.url}/#website`,
        url: `${brand.url}/`,
        name: "Propingo",
        description: "WhatsApp Business API platform for a shared team inbox, campaigns, message templates, and chatbot automation.",
        inLanguage: "en-IN",
        publisher: { "@id": `${brand.url}/#organization` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${brand.url}/#software`,
        name: "Propingo",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web browser",
        url: `${brand.url}/`,
        description: "WhatsApp Business API platform with a team inbox, campaigns, message templates, and chatbot automation.",
        offers: plans.map((plan) => ({
          "@type": "Offer",
          name: `${plan.name} plan`,
          description: plan.description,
          price: plan.price.replace(/[^\d]/g, ""),
          priceCurrency: "INR",
          url: `${brand.url}/pricing`,
        })),
        publisher: { "@id": `${brand.url}/#organization` },
      },
    ],
  };
}
