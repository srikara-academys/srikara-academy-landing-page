"use client";

import * as React from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Primitives";
import { slugify } from "@/lib/utils";
import type { AdminSessionUser, BlogPost } from "@/types";

interface BlogsTabProps {
  user: AdminSessionUser;
  roleLabel: string;
  blogs: BlogPost[];
  setBlogs: React.Dispatch<React.SetStateAction<BlogPost[]>>;
  notify: (msg: string) => void;
}

export function BlogsTab({
  user,
  roleLabel,
  blogs,
  setBlogs,
  notify,
}: BlogsTabProps) {
  const [blogTitle, setBlogTitle] = React.useState("");
  const [blogCategory, setBlogCategory] = React.useState("Technology & Software");
  const [blogExcerpt, setBlogExcerpt] = React.useState("");
  const [blogContent, setBlogContent] = React.useState("");

  const saveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/blogs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug: slugify(blogTitle),
        title: blogTitle,
        excerpt: blogExcerpt,
        content: blogContent,
        category: blogCategory,
        image: "/images/cat-technology.jpg",
        authorName: user.name,
        authorRole: roleLabel,
        readTime: "4 min read",
        featured: false,
        published: true,
      }),
    });
    const json = await res.json();
    if (res.ok) {
      setBlogs((prev) => [json.blog, ...prev]);
      setBlogTitle("");
      setBlogExcerpt("");
      setBlogContent("");
      notify("Blog article published.");
    } else {
      notify(json.error || "Unable to save article.");
    }
  };

  const removeBlog = async (id: string) => {
    const res = await fetch(`/api/admin/blogs?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setBlogs((prev) => prev.filter((b) => b.id !== id));
      notify("Article deleted.");
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
      <form
        onSubmit={saveBlog}
        className="xl:col-span-5 rounded-2xl border border-[#E5E5E5] bg-white p-6 space-y-4 h-fit"
      >
        <h2 className="text-lg font-bold text-[#111111]">
          Publish New Article
        </h2>
        <Input
          required
          placeholder="Article Title"
          value={blogTitle}
          onChange={(e) => setBlogTitle(e.target.value)}
        />
        <Input
          required
          placeholder="Category (e.g., Artificial Intelligence)"
          value={blogCategory}
          onChange={(e) => setBlogCategory(e.target.value)}
        />
        <Textarea
          required
          placeholder="Short Excerpt"
          value={blogExcerpt}
          onChange={(e) => setBlogExcerpt(e.target.value)}
        />
        <Textarea
          required
          placeholder="Article Content (use ### for headings)"
          className="min-h-[160px]"
          value={blogContent}
          onChange={(e) => setBlogContent(e.target.value)}
        />
        <Button type="submit" variant="primary" className="w-full">
          <Plus className="h-4 w-4" />
          <span>Publish Article</span>
        </Button>
      </form>

      <div className="xl:col-span-7 space-y-3">
        {blogs.map((b) => (
          <div
            key={b.id}
            className="flex items-center justify-between gap-4 rounded-2xl border border-[#E5E5E5] bg-white p-4"
          >
            <div>
              <h3 className="text-sm font-bold text-[#111111]">{b.title}</h3>
              <p className="text-xs text-[#666666]">
                {b.category} · {b.publishedAt}
              </p>
            </div>
            <button
              type="button"
              onClick={() => removeBlog(b.id)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E5E5] text-[#B90012] hover:bg-[#B90012]/10 cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
