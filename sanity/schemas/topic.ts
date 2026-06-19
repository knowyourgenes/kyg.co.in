import { defineType, defineField } from "sanity";

export const topic = defineType({
  name: "topic",
  title: "Help Topic",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title", maxLength: 64 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "summary",
      type: "text",
      rows: 2,
      description: "One-line 'what it covers', shown on the topic cards.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "intro",
      type: "text",
      rows: 3,
      description: "Intro paragraph shown at the top of the topic page.",
    }),
    defineField({
      name: "iconKey",
      type: "string",
      description:
        "Decorative icon key (before, how, types, results, cost, privacy).",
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
  preview: { select: { title: "title", subtitle: "summary" } },
});
