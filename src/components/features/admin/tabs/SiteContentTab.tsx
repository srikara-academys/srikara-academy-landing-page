"use client";

import * as React from "react";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Primitives";
import type { MediaAssetItem, SiteContentItem } from "@/types";
import type { AdminPermissions } from "@/components/features/admin/types";

interface SiteContentTabProps {
  permissions: AdminPermissions;
  siteContent: SiteContentItem[];
  setSiteContent: React.Dispatch<React.SetStateAction<SiteContentItem[]>>;
  mediaAssets: MediaAssetItem[];
  setMediaAssets: React.Dispatch<React.SetStateAction<MediaAssetItem[]>>;
  notify: (msg: string) => void;
}

export function SiteContentTab({
  permissions,
  siteContent,
  setSiteContent,
  mediaAssets,
  setMediaAssets,
  notify,
}: SiteContentTabProps) {
  const [mediaTitle, setMediaTitle] = React.useState("");
  const [mediaUrl, setMediaUrl] = React.useState("");
  const [mediaAlt, setMediaAlt] = React.useState("");

  const saveContentKey = async (key: string, value: string) => {
    const res = await fetch("/api/admin/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "siteContent", key, value }),
    });
    if (res.ok) {
      notify("Website content updated.");
    }
  };

  const addMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "media",
        title: mediaTitle,
        url: mediaUrl,
        altText: mediaAlt,
        category: "Custom",
      }),
    });
    const json = await res.json();
    if (res.ok) {
      setMediaAssets((prev) => [json.media, ...prev]);
      setMediaTitle("");
      setMediaUrl("");
      setMediaAlt("");
      notify("Media asset registered.");
    }
  };

  return (
    <div className="space-y-8">
      {permissions.canManageSiteContent && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[#111111]">
            Website Content Blocks
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {siteContent.map((item) => (
              <div
                key={item.key}
                className="rounded-2xl border border-[#E5E5E5] bg-white p-5 space-y-3"
              >
                <div>
                  <p className="text-xs font-bold uppercase text-[#B90012]">
                    {item.section}
                  </p>
                  <p className="text-sm font-bold text-[#111111]">
                    {item.label}
                  </p>
                </div>
                <Textarea
                  value={item.value}
                  onChange={(e) =>
                    setSiteContent((prev) =>
                      prev.map((sc) =>
                        sc.key === item.key
                          ? { ...sc, value: e.target.value }
                          : sc
                      )
                    )
                  }
                />
                <Button
                  type="button"
                  size="sm"
                  onClick={() => saveContentKey(item.key, item.value)}
                >
                  Save Content
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {permissions.canManageMedia && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[#111111]">Media Library</h2>
          <form
            onSubmit={addMedia}
            className="grid grid-cols-1 gap-3 md:grid-cols-4 rounded-2xl border border-[#E5E5E5] bg-white p-4"
          >
            <Input
              required
              placeholder="Title"
              value={mediaTitle}
              onChange={(e) => setMediaTitle(e.target.value)}
            />
            <Input
              required
              placeholder="Image path (e.g. /images/facility-lab.jpg)"
              value={mediaUrl}
              onChange={(e) => setMediaUrl(e.target.value)}
            />
            <Input
              required
              placeholder="Alt text"
              value={mediaAlt}
              onChange={(e) => setMediaAlt(e.target.value)}
            />
            <Button type="submit" variant="primary">
              Register Asset
            </Button>
          </form>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mediaAssets.map((m) => (
              <div
                key={m.id}
                className="rounded-xl border border-[#E5E5E5] bg-white p-3.5 text-xs space-y-1"
              >
                <p className="font-bold text-[#111111]">{m.title}</p>
                <p className="text-[#B90012] font-mono">{m.url}</p>
                <p className="text-[#666666]">{m.altText}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
