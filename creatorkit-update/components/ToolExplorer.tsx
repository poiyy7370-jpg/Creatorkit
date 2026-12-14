"use client";

import { useState } from "react";
import ToolCard from "@/components/ToolCard";
import { tools, categories } from "@/lib/tools";

const options = ["All", ...categories] as const;
type Filter = (typeof options)[number];

export default function ToolExplorer() {
  const [active, setActive] = useState<Filter>("All");

  const visible =
    active === "All" ? tools : tools.filter((t) => t.category === active);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter tools by category"
        className="mb-6 flex flex-wrap gap-2"
      >
        {options.map((option) => {
          const count =
            option === "All"
              ? tools.length
              : tools.filter((t) => t.category === option).length;
          const selected = option === active;

          return (
            <button
              key={option}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(option)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
                selected
                  ? "border-amber-400 bg-amber-400 text-black"
                  : "border-amber-400/30 bg-slate-900 text-slate-300 hover:border-amber-400 hover:text-amber-300"
              }`}
            >
              {option}{" "}
              <span className={selected ? "text-black/70" : "text-slate-500"}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((t) => (
          <ToolCard key={t.slug} t={t} />
        ))}
      </div>
    </div>
  );
}
