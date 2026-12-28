"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Search, X } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { BlogCard } from "@/components/shared/BlogCard";
import { Reveal, Stagger, StaggerItem } from "@/components/features/courses/course-motion";
import { formatDate } from "@/lib/utils";
import type { BlogPost } from "@/types";

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                   */
/* -------------------------------------------------------------------------- */

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}

function Meta({ post, light = false }: { post: BlogPost; light?: boolean }) {
  return (
    <p className={`text-xs ${light ? "text-white/60" : "text-[#7A7A7A]"}`}>
      <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
      <span aria-hidden="true" className="mx-2">·</span>
      {post.readTime}
    </p>
  );
}

function Thumb({
  post,
  sizes,
  priority = false,
  className = "",
}: {
  post: BlogPost;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-[#1A1A1D] ${className}`}>
      {post.image ? (
        <Image
          src={post.image}
          alt=""
          fill
          priority={priority}
          unoptimized={post.image.startsWith("http")}
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Resources hub                                                             */
/* -------------------------------------------------------------------------- */

export function BlogCatalogClient({ posts }: { posts: BlogPost[] }) {
  const [search, setSearch] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState("All");
  const [subEmail, setSubEmail] = React.useState("");
  const [subDone, setSubDone] = React.useState(false);
  const listRef = React.useRef<HTMLDivElement>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subEmail.trim()) return;
    setSubDone(true);
    setSubEmail("");
  };

  const sorted = React.useMemo(
    () =>
      [...posts].sort(
        (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      ),
    [posts]
  );

  const topics = React.useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of sorted) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
  }, [sorted]);

  const lead = sorted.find((p) => p.featured) ?? sorted[0];
  const secondary = sorted.filter((p) => p !== lead).slice(0, 2);
  const isBrowsing = selectedCategory === "All" && !search.trim();

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return sorted.filter((p) => {
      if (selectedCategory !== "All" && p.category !== selectedCategory) return false;
      if (q) {
        const text = `${p.title} ${p.excerpt} ${p.category} ${p.authorName}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [sorted, search, selectedCategory]);

  // While browsing, the lead + secondary stories sit above; don't repeat them.
  const shownAbove = new Set(isBrowsing ? [lead, ...secondary].filter(Boolean) : []);
  const listPosts = filtered.filter((p) => !shownAbove.has(p));

  const pickTopic = (name: string) => {
    setSelectedCategory(name);
    requestAnimationFrame(() =>
      listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    );
  };

  const lastUpdated = sorted[0] ? formatDate(sorted[0].publishedAt) : null;

  return (
    <div className="bg-white">
      {/* =================================================================
          HERO — ink, editorial headline, topic index
         ================================================================= */}
      <section className="course-hero relative overflow-hidden bg-[#111111] text-white">
        <div aria-hidden="true" className="course-hero-grid pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[#B5121B]" />

        <div className="container-page relative grid grid-cols-1 gap-12 pb-14 pt-8 md:pb-16 md:pt-10 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-7">
            <Breadcrumb
              light
              items={[
                { name: "Home", path: "/" },
                { name: "Resources & Blog", path: "/resources" },
              ]}
            />
            <Reveal as="p" y={10} className="flex items-center gap-3 pt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#F2B400]">
              <span aria-hidden="true" className="signature-slash" />
              Knowledge Hub
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="heading-1 max-w-2xl text-balance text-white">
                Insights for careers in tech, data, finance &amp; marketing
              </h1>
            </Reveal>
            <Reveal as="p" delay={0.12} className="max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
              Practical guides, career checklists and industry perspectives from
              the trainers at Srikara Academy.
            </Reveal>
            <Reveal delay={0.18} className="flex flex-wrap gap-x-8 gap-y-2 border-t border-white/10 pt-5 text-sm text-white/60">
              <span>
                <strong className="font-semibold text-white">{sorted.length}</strong> articles
              </span>
              <span>
                <strong className="font-semibold text-white">{topics.length}</strong> topics
              </span>
              {lastUpdated && (
                <span>
                  Last updated <strong className="font-semibold text-white">{lastUpdated}</strong>
                </span>
              )}
            </Reveal>
          </div>

          <Reveal delay={0.2} className="self-end lg:col-span-5">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
              Browse by topic
            </p>
            <ul className="border-t border-white/10">
              {topics.map((t) => (
                <li key={t.name} className="border-b border-white/10">
                  <button
                    type="button"
                    onClick={() => pickTopic(t.name)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left"
                  >
                    <span className="text-[15px] font-medium text-white/85 transition-colors group-hover:text-white">
                      {t.name}
                    </span>
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs text-white/40">
                        {String(t.count).padStart(2, "0")}
                      </span>
                      <ArrowRight className="h-4 w-4 text-white/30 transition-[transform,color] group-hover:translate-x-0.5 group-hover:text-[#F2B400]" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* =================================================================
          LEAD STORY + SECONDARY STORIES
         ================================================================= */}
      {isBrowsing && lead && (
        <section className="border-b border-[#E7E5E1] py-14 md:py-20">
          <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal as="div" className="lg:col-span-7">
              <article className="group">
                <Link href={`/resources/${lead.slug}`} className="block" aria-label={lead.title}>
                  <Thumb
                    post={lead}
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="aspect-[16/9] rounded-xl"
                  />
                </Link>
                <div className="mt-6 space-y-3">
                  <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em]">
                    <span className="text-[#B5121B]">Editor&rsquo;s pick</span>
                    <span aria-hidden="true" className="h-px w-5 bg-[#CFCCC6]" />
                    <span className="text-[#7A7A7A]">{lead.category}</span>
                  </p>
                  <h2 className="heading-2 text-balance text-[#111111]">
                    <Link
                      href={`/resources/${lead.slug}`}
                      className="bg-[linear-gradient(#B5121B,#B5121B)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]"
                    >
                      {lead.title}
                    </Link>
                  </h2>
                  <p className="max-w-2xl text-[16px] leading-relaxed text-[#555555]">{lead.excerpt}</p>
                  <div className="flex items-center gap-3 pt-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111111] text-[11px] font-bold text-[#F2B400]">
                      {initials(lead.authorName)}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#111111]">{lead.authorName}</p>
                      <Meta post={lead} />
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>

            {secondary.length > 0 && (
              <div className="lg:col-span-5">
                <Reveal as="p" className="mb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A7A7A]">
                  Also worth reading
                </Reveal>
                <Stagger as="div" className="divide-y divide-[#E7E5E1] border-t border-[#111111]">
                  {secondary.map((p) => (
                    <StaggerItem as="div" key={p.id}>
                      <article className="group grid grid-cols-[1fr_auto] gap-5 py-6">
                        <div className="space-y-2">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B5121B]">
                            {p.category}
                          </p>
                          <h3 className="text-lg font-semibold leading-snug text-[#111111] transition-colors group-hover:text-[#B5121B]">
                            <Link href={`/resources/${p.slug}`}>{p.title}</Link>
                          </h3>
                          <p className="line-clamp-2 text-sm leading-relaxed text-[#666666]">{p.excerpt}</p>
                          <Meta post={p} />
                        </div>
                        <Link href={`/resources/${p.slug}`} aria-hidden="true" tabIndex={-1}>
                          <Thumb post={p} sizes="140px" className="h-24 w-28 rounded-lg sm:h-28 sm:w-36" />
                        </Link>
                      </article>
                    </StaggerItem>
                  ))}
                </Stagger>
                <Link
                  href="/courses"
                  className="mt-2 flex items-center justify-between rounded-xl bg-[#F7F6F3] px-5 py-4 text-sm font-semibold text-[#111111] transition-colors hover:bg-[#EFEDE9]"
                >
                  Turn reading into a career — explore courses
                  <ArrowUpRight className="h-4 w-4 text-[#B5121B]" />
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* =================================================================
          FILTER BAR (sticky) + LIBRARY
         ================================================================= */}
      <div ref={listRef} className="scroll-mt-16 lg:scroll-mt-[72px]">
        <div className="course-subnav sticky z-30 border-b border-[#E7E5E1] bg-white">
          <div className="container-page flex flex-col gap-3 py-3 md:flex-row md:items-center md:justify-between md:gap-6 md:py-0">
            <ul
              role="tablist"
              aria-label="Filter by topic"
              className="-mb-px flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {["All", ...topics.map((t) => t.name)].map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <li key={cat} className="shrink-0">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(cat)}
                      className={`cursor-pointer border-b-2 px-2.5 py-2 text-[13px] font-semibold transition-colors md:py-4 md:text-sm ${
                        active
                          ? "border-[#B5121B] text-[#111111]"
                          : "border-transparent text-[#666666] hover:text-[#111111]"
                      }`}
                    >
                      {cat === "All" ? "All topics" : cat}
                    </button>
                  </li>
                );
              })}
            </ul>

            <label className="relative block w-full shrink-0 md:w-52 xl:w-60">
              <span className="sr-only">Search articles</span>
              <Search className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7A7A]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles"
                className="w-full border-0 border-b border-[#D9D6D1] bg-transparent py-2 pl-7 pr-7 text-sm text-[#111111] placeholder:text-[#9A9690] focus:border-[#111111] focus:outline-none"
              />
              {search && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearch("")}
                  className="absolute right-0 top-1/2 -translate-y-1/2 cursor-pointer p-1 text-[#7A7A7A] hover:text-[#111111]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </label>
          </div>
        </div>

        <section className="py-12 md:py-16">
          <div className="container-page space-y-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="heading-3 text-[#111111]">
                {isBrowsing ? "More from the library" : selectedCategory !== "All" ? selectedCategory : "Search results"}
              </h2>
              <p className="text-sm text-[#7A7A7A]" aria-live="polite">
                {isBrowsing
                  ? `${sorted.length} articles in total`
                  : `${filtered.length} ${filtered.length === 1 ? "article" : "articles"}${
                      search.trim() ? ` for “${search.trim()}”` : ""
                    }`}
              </p>
            </div>

            {listPosts.length === 0 ? (
              isBrowsing ? null : (
                <div className="rounded-xl border border-dashed border-[#D9D6D1] px-6 py-14 text-center">
                  <p className="text-base font-semibold text-[#111111]">No articles match your search</p>
                  <p className="mt-1 text-sm text-[#666666]">Try a different keyword or browse all topics.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setSelectedCategory("All");
                    }}
                    className="mt-5 cursor-pointer text-sm font-semibold text-[#B5121B] underline-offset-4 hover:underline"
                  >
                    Show all articles
                  </button>
                </div>
              )
            ) : (
              <Stagger
                key={`${selectedCategory}-${search}`}
                as="div"
                className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
              >
                {listPosts.map((post) => (
                  <StaggerItem as="div" key={post.id}>
                    <BlogCard post={post} />
                  </StaggerItem>
                ))}
              </Stagger>
            )}
          </div>
        </section>
      </div>

      {/* =================================================================
          NEWSLETTER
         ================================================================= */}
      <section className="border-t border-[#E7E5E1] bg-[#F7F6F3] py-14 md:py-16">
        <div className="container-page grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-16">
          <Reveal className="space-y-3 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B5121B]">
              Career &amp; batch updates
            </p>
            <h2 className="heading-2 text-balance text-[#111111]">
              New guides and batch dates, straight to your inbox
            </h2>
            <p className="text-[15px] leading-relaxed text-[#666666]">
              Occasional emails with fresh articles, upcoming batches in Coimbatore
              and live online, and career preparation tips.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            {subDone ? (
              <p className="inline-flex items-center gap-2.5 rounded-xl border border-[#CFE6D7] bg-white px-5 py-4 text-sm font-semibold text-[#1E7B46]">
                <CheckCircle2 className="h-4 w-4" />
                You&apos;re subscribed. We&apos;ll share upcoming guides &amp; batches.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3 sm:flex-row">
                <label className="flex-1">
                  <span className="sr-only">Email address</span>
                  <input
                    type="email"
                    required
                    value={subEmail}
                    onChange={(e) => setSubEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-12 w-full rounded-lg border border-[#D9D6D1] bg-white px-4 text-sm text-[#111111] placeholder:text-[#9A9690] focus:border-[#111111] focus:outline-none"
                  />
                </label>
                <button
                  type="submit"
                  className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#B5121B] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#8F0010]"
                >
                  Subscribe
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
