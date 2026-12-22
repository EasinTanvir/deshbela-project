import { Inter, Playfair_Display, Source_Serif_4 } from "next/font/google";
import localFont from "next/font/local";
import defaultFavicon from "@/assets/icons/favicon.ico";
import AppToaster from "@/components/common/AppToaster";
import Chatbot from "@/components/chatbot/Chatbot";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SiteChrome from "@/components/layout/SiteChrome";
import { getSiteConfig } from "@/lib/siteData";
import { getSiteUrl } from "@/lib/siteUrl";
import "@/styles/globals.css";

export const dynamic = "force-dynamic";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const solaimanLipi = localFont({
  variable: "--font-solaiman",
  src: [
    { path: "../assets/fonts/SolaimanLipi-normal.ttf", weight: "400", style: "normal" },
    { path: "../assets/fonts/SolaimanLipi-bold.ttf", weight: "700", style: "normal" },
  ],
});

export async function generateMetadata() {
  const site = await getSiteConfig();

  return {
    metadataBase: new URL(await getSiteUrl()),
    title: {
      default: site.seo.siteTitle,
      template: `%s | ${site.name}`,
    },
    description: site.description,
    applicationName: site.name,
    icons: { icon: site.faviconUrl || defaultFavicon.src },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: site.seo.siteTitle,
      description: site.description,
      locale: "en_US",
      url: "/",
    },
    twitter: {
      card: "summary_large_image",
      title: site.seo.siteTitle,
      description: site.description,
    },
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${sourceSerif.variable} ${solaimanLipi.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <SiteChrome header={<Header />} footer={<Footer />} chatbot={<Chatbot />}>
          {children}
        </SiteChrome>
        <AppToaster />
      </body>
    </html>
  );
}
