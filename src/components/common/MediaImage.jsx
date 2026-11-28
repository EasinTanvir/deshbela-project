import Image from "next/image";
import { isUploadedImage } from "@/lib/imageSource";

export default function MediaImage({ file, alt, sizes }) {
  const isUpload = isUploadedImage(file);

  return (
    <Image
      src={file}
      alt={alt}
      fill
      sizes={sizes}
      unoptimized={isUpload}
      placeholder={isUpload ? "empty" : "blur"}
      className="object-cover"
    />
  );
}
