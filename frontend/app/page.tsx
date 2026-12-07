import ChatApp from "../components/ChatApp";
import AboutSection from "../components/AboutSection";

const SITE_URL = "https://tc-ninja.vercel.app";
const MARABUNTA = { "@type": "Organization", name: "Marabunta Labs", url: "https://marabunta-labs.vercel.app" };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "T&C Ninja",
      url: SITE_URL,
      description:
        "Chatbot that answers questions about the Terms & Conditions of social media platforms in plain language, based on their official policies.",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web",
      inLanguage: ["en", "es"],
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
      publisher: MARABUNTA,
      author: MARABUNTA,
    },
    { "@type": "WebSite", name: "T&C Ninja", url: SITE_URL },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ChatApp>
        <AboutSection />
      </ChatApp>
    </>
  );
}
