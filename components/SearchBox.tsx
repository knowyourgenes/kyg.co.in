"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { ArticleListItem } from "../sanity/fetch";
import { SearchIcon } from "./Icons";

type Props = {
  index: ArticleListItem[];
  placeholder: string;
  examples: string[];
};

export default function SearchBox({ index, placeholder, examples }: Props) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return index
      .filter((a) => {
        const hay =
          `${a.question} ${a.shortAnswer} ${a.topicTitle ?? ""}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 6);
  }, [query, index]);

  const showResults = open && query.trim().length > 0;

  return (
    <div className="search">
      <div className="search__field">
        <SearchIcon className="search__icon" />
        <input
          className="search__input"
          type="text"
          value={query}
          placeholder={placeholder}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          aria-label="Search the help centre"
        />
      </div>

      {showResults ? (
        <div className="search__results">
          {results.length > 0 ? (
            results.map((r) => (
              <Link
                key={r.slug}
                href={`/help/${r.slug}`}
                className="search__result"
              >
                <div className="search__result-q">{r.question}</div>
                {r.topicTitle ? (
                  <div className="search__result-topic">{r.topicTitle}</div>
                ) : null}
              </Link>
            ))
          ) : (
            <div className="search__empty">
              No matching question yet. Try browsing the help topics below.
            </div>
          )}
        </div>
      ) : null}

      {examples?.length ? (
        <div className="search__chips">
          {examples.map((ex) => (
            <button
              key={ex}
              type="button"
              className="chip"
              onClick={() => setQuery(ex)}
            >
              {ex}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
