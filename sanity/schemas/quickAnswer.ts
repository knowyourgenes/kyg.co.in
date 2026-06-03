import { defineType, defineField } from "sanity";

export const quickAnswer = defineType({
  name: "quickAnswer",
  title: "Quick Answer",
  type: "document",
  fields: [
    defineField({
      name: "question",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "answer",
      type: "text",
      rows: 2,
      description:
        "Single-sentence answer written to be lifted by search engines / AI.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "relatedArticle",
      type: "reference",
      to: [{ type: "article" }],
      description: "Optional link to the fuller answer.",
    }),
    defineField({ name: "order", type: "number", initialValue: 0 }),
  ],
  orderings: [
    {
      title: "Display order",
      name: "displayOrder",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: { select: { title: "question", subtitle: "answer" } },
});
