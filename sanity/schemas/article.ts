import { defineType, defineField, defineArrayMember } from "sanity";

export const article = defineType({
  name: "article",
  title: "Help Article",
  type: "document",
  fields: [
    defineField({
      name: "question",
      title: "Question (headline)",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "question", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "topic",
      type: "reference",
      to: [{ type: "topic" }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "shortAnswer",
      title: "Short answer (AEO line)",
      type: "text",
      rows: 3,
      description:
        "The single self-contained sentence that fully answers the question.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "body",
      title: "Detail",
      type: "array",
      of: [
        {
          type: "block",
          styles: [{ title: "Normal", value: "normal" }],
          lists: [],
        },
      ],
      description: "Supporting detail below the short answer.",
    }),
    defineField({
      name: "table",
      title: "Comparison table (optional)",
      type: "object",
      fields: [
        defineField({
          name: "headers",
          type: "array",
          of: [{ type: "string" }],
        }),
        defineField({
          name: "rows",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              name: "row",
              fields: [
                defineField({
                  name: "cells",
                  type: "array",
                  of: [{ type: "string" }],
                }),
              ],
              preview: {
                select: { cells: "cells" },
                prepare: ({ cells }) => ({ title: (cells ?? []).join(" · ") }),
              },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "verifyNote",
      title: "Verify-before-publishing note (optional)",
      type: "text",
      rows: 2,
    }),
    defineField({ name: "order", type: "number", initialValue: 0 }),
    defineField({
      name: "publishedAt",
      title: "Published at",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
  ],
  orderings: [
    {
      title: "Display order",
      name: "displayOrder",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: { select: { title: "question", subtitle: "topic.title" } },
});
