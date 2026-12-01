import Image from "next/image";
import Link from "next/link";
import { isUploadedImage } from "@/lib/imageSource";

export default function OverlayNewsCard({ article, size = "small" }) {
  const isLarge = size === "large";

  return (
    <article className="h-full">
      <Link
        href={`/news/${article.slug}`}
        className={`group relative block h-full overflow-hidden bg-surface ${isLarge ? "aspect-[16/10]" : "aspect-[16/10] lg:aspect-auto lg:min-h-44"}`}
      >
        <Image
          src={article.image}
          alt={article.title}
          fill
          unoptimized={isUploadedImage(article.image)}
          placeholder={isUploadedImage(article.image) ? "empty" : "blur"}
          sizes={isLarge ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
          className="object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/50 to-transparent px-4 pb-3 pt-12">
          <h3
            className={`font-serif font-bold leading-snug text-paper group-hover:underline ${isLarge ? "text-2xl md:text-3xl" : "text-base md:text-lg"}`}
          >
            {article.title}
          </h3>
        </div>
      </Link>
    </article>
  );
}
