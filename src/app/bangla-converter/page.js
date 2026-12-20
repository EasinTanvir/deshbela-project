import BanglaConverter from "@/components/pages/banglaConverter/BanglaConverter";

export const metadata = {
  title: "Bangla Converter",
  description: "Convert Bangla text between Unicode and Bijoy, and fix broken Unicode or Bijoy text, free and in your browser.",
  alternates: { canonical: "/bangla-converter" },
};

export default function BanglaConverterPage() {
  return <BanglaConverter />;
}
