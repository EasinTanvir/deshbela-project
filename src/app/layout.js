import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import AppToaster from "@/components/common/AppToaster";
import Chatbot from "@/components/chatbot/Chatbot";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { getSiteConfig } from "@/lib/siteData";
import "@/styles/globals.css";

export const dynamic = "force-dynamic";

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

export async function generateMetadata() {
  const site = await getSiteConfig();

  return {
    metadataBase: new URL(site.siteUrl),
    title: {
      default: site.seo.siteTitle,
      template: `%s | ${site.name}`,
    },
    description: site.description,
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sourceSans.variable} ${sourceSerif.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Chatbot />
        <AppToaster />
      </body>
    </html>
  );
}
