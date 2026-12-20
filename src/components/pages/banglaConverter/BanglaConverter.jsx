import Breadcrumb from "@/components/common/Breadcrumb";
import Container from "@/components/common/Container";
import ConverterTool from "@/components/pages/banglaConverter/ConverterTool";

export default function BanglaConverter() {
  return (
    <Container className="mt-6">
      <Breadcrumb items={[{ label: "Bangla Converter", href: "/bangla-converter" }]} />
      <header className="mt-4 border-b-2 border-ink pb-3">
        <h1 className="font-serif text-4xl font-bold leading-tight text-ink md:text-5xl">Bangla Converter</h1>
        <p className="mt-2 max-w-2xl text-base text-muted">
          Change Bangla text between Unicode and Bijoy, or clean up broken text. It all happens in your browser, nothing is sent anywhere.
        </p>
      </header>

      <div className="mt-8">
        <ConverterTool />
      </div>
    </Container>
  );
}
