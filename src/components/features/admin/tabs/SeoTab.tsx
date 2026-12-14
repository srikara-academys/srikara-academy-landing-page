"use client";

import * as React from "react";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Primitives";
import type { SeoMetaItem } from "@/types";

interface SeoTabProps {
  seoMeta: SeoMetaItem[];
  setSeoMeta: React.Dispatch<React.SetStateAction<SeoMetaItem[]>>;
  notify: (msg: string) => void;
}

export function SeoTab({ seoMeta, setSeoMeta, notify }: SeoTabProps) {
  const [seoRoute, setSeoRoute] = React.useState("/");
  const [seoTitle, setSeoTitle] = React.useState("");
  const [seoDesc, setSeoDesc] = React.useState("");

  const saveSeo = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "seo",
        route: seoRoute,
        title: seoTitle,
        description: seoDesc,
        canonicalPath: seoRoute,
      }),
    });
    const json = await res.json();
    if (res.ok) {
      setSeoMeta((prev) => {
        const idx = prev.findIndex((s) => s.route === json.seo.route);
        if (idx >= 0) {
          const copy = [...prev];
          copy[idx] = json.seo;
          return copy;
        }
        return [...prev, json.seo];
      });
      notify("SEO metadata updated.");
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
      <form
        onSubmit={saveSeo}
        className="xl:col-span-5 rounded-2xl border border-[#E5E5E5] bg-white p-6 space-y-4 h-fit"
      >
        <h2 className="text-lg font-bold text-[#111111]">
          Update Page SEO Metadata
        </h2>
        <Input
          required
          placeholder="Route (e.g. /about)"
          value={seoRoute}
          onChange={(e) => setSeoRoute(e.target.value)}
        />
        <Input
          required
          placeholder="Meta Title"
          value={seoTitle}
          onChange={(e) => setSeoTitle(e.target.value)}
        />
        <Textarea
          required
          placeholder="Meta Description"
          value={seoDesc}
          onChange={(e) => setSeoDesc(e.target.value)}
        />
        <Button type="submit" variant="primary" className="w-full">
          Save SEO Metadata
        </Button>
      </form>

      <div className="xl:col-span-7 space-y-3">
        {seoMeta.map((s) => (
          <div
            key={s.id}
            className="rounded-2xl border border-[#E5E5E5] bg-white p-4 space-y-1"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#B90012]">
                {s.route}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSeoRoute(s.route);
                  setSeoTitle(s.title);
                  setSeoDesc(s.description);
                }}
                className="text-xs font-semibold text-[#111111] hover:underline cursor-pointer"
              >
                Load into Editor
              </button>
            </div>
            <p className="text-sm font-bold text-[#111111]">{s.title}</p>
            <p className="text-xs text-[#666666]">{s.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
