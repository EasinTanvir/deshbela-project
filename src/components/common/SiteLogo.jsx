import Image from "next/image";

export default function SiteLogo({ site, imageClass = "h-12 max-w-40", textClass = "", preload = false }) {
  if (!site.logoUrl) {
    return <span className={textClass}>{site.name}</span>;
  }

  return (
    <Image
      src={site.logoUrl}
      alt={site.name}
      width={240}
      height={90}
      preload={preload}
      className={`w-auto object-contain mix-blend-multiply ${imageClass}`}
    />
  );
}
