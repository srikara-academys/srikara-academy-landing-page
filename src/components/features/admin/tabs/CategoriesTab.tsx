"use client";

import * as React from "react";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Primitives";
import type { CourseCategory } from "@/types";

interface CategoriesTabProps {
  categories: CourseCategory[];
  setCategories: React.Dispatch<React.SetStateAction<CourseCategory[]>>;
  notify: (msg: string) => void;
}

export function CategoriesTab({
  categories,
  setCategories,
  notify,
}: CategoriesTabProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-[#111111]">Course Categories</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="rounded-2xl border border-[#E5E5E5] bg-white p-5 space-y-3"
          >
            <Input
              value={cat.name}
              onChange={(e) =>
                setCategories((prev) =>
                  prev.map((c) =>
                    c.id === cat.id ? { ...c, name: e.target.value } : c
                  )
                )
              }
            />
            <Textarea
              value={cat.description}
              onChange={(e) =>
                setCategories((prev) =>
                  prev.map((c) =>
                    c.id === cat.id ? { ...c, description: e.target.value } : c
                  )
                )
              }
            />
            <Button
              type="button"
              size="sm"
              onClick={async () => {
                const res = await fetch("/api/admin/categories", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(cat),
                });
                if (res.ok) notify("Category updated.");
              }}
            >
              Save Category
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
