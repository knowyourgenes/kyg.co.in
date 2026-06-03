"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { QuickAnswer } from "../sanity/fetch";
import { SearchIcon } from "./Icons";

export default function QuickAnswersList({ items }: { items: QuickAnswer[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) =>
      `${i.question} ${i.answer}`.toLowerCase().includes(q),
    );
  }, [query, items]);

  return (
    <div>
      <div className="search" style={{ marginTop: 0, maxWidth: 520 }}>
        <div className="search__field">
          <SearchIcon className="search__icon" />
          <input
            className="search__input"
            type="text"
            value={query}
            placeholder="Filter quick answers…"
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Filter quick answers"
          />
        </div>
      </div>

      <div className="qa__list">
        {filtered.map((q) => (
          <div key={q.question} className="qa-item">
            <div className="qa-item__q">{q.question}</div>
            <p className="qa-item__a">{q.answer}</p>
            {q.relatedSlug ? (
              <Link href={`/help/${q.relatedSlug}`} className="qa-item__more">
                Read the full answer →
              </Link>
            ) : null}
          </div>
        ))}
        {filtered.length === 0 ? (
          <div className="search__empty" style={{ padding: "20px 0" }}>
            No quick answer matches “{query}”.
          </div>
        ) : null}
      </div>
    </div>
  );
}
