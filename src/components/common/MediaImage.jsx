import Image from "next/image";

export default function MediaImage({ file, alt, sizes }) {
  return <Image src={file} alt={alt} fill sizes={sizes} className="object-cover" />;
}
