import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { BlogPost } from "@/types";

/** Editorial article card: flat, image-led, typographic hierarchy. */
export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group flex h-full flex-col">
      <Link
        href={`/resources/${post.slug}`}
        aria-hidden="true"
        tabIndex={-1}
        className="relative block aspect-[3/2] w-full overflow-hidden rounded-xl bg-[#1A1A1D]"
      >
        {post.image ? (
          <Image
            src={post.image}
            alt=""
            fill
            unoptimized={post.image.startsWith("http")}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col pt-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B5121B]">
          {post.category}
        </p>
        <h3 className="mt-2 text-xl font-semibold leading-snug text-[#111111] text-balance transition-colors group-hover:text-[#B5121B]">
          <Link href={`/resources/${post.slug}`}>{post.title}</Link>
        </h3>
        <p className="mb-5 mt-2.5 line-clamp-2 text-[15px] leading-relaxed text-[#666666]">
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-[#E7E5E1] pt-4">
          <p className="text-xs text-[#7A7A7A]">
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            <span aria-hidden="true" className="mx-2">·</span>
            {post.readTime}
          </p>
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E7E5E1] text-[#111111] transition-colors group-hover:border-[#B5121B] group-hover:bg-[#B5121B] group-hover:text-white"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
