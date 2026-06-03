import { defineType, defineField, defineArrayMember } from "sanity";

const linkArray = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "array",
    of: [
      defineArrayMember({
        type: "object",
        name: "link",
        fields: [
          defineField({
            name: "label",
            type: "string",
            validation: (r) => r.required(),
          }),
          defineField({
            name: "href",
            type: "string",
            description:
              "Path or in-page anchor, e.g. /quick-answers or #topics",
            validation: (r) => r.required(),
          }),
        ],
        preview: { select: { title: "label", subtitle: "href" } },
      }),
    ],
  });

export const homepage = defineType({
  name: "homepage",
  title: "Homepage & Site",
  type: "document",
  groups: [
    { name: "brand", title: "Brand & Nav" },
    { name: "hero", title: "Hero" },
    { name: "topics", title: "Topics section" },
    { name: "how", title: "How it works" },
    { name: "trust", title: "Trust strip" },
    { name: "quick", title: "Quick answers" },
    { name: "newsletter", title: "Newsletter" },
    { name: "footer", title: "Footer" },
  ],
  fields: [
    // Brand & nav
    defineField({
      name: "brandName",
      type: "string",
      group: "brand",
      initialValue: "kyg",
    }),
    defineField({
      name: "brandTld",
      type: "string",
      group: "brand",
      initialValue: ".co.in",
    }),
    defineField({
      name: "tagline",
      type: "string",
      group: "brand",
      description: "e.g. the genetic-testing help centre",
    }),
    { ...linkArray("navLinks", "Nav links"), group: "brand" },
    defineField({
      name: "navCtaLabel",
      title: "Nav CTA label",
      type: "string",
      group: "brand",
    }),
    defineField({
      name: "navCtaHref",
      title: "Nav CTA href",
      type: "string",
      group: "brand",
    }),

    // Hero
    defineField({ name: "heroEyebrow", type: "string", group: "hero" }),
    defineField({ name: "heroHeadline", type: "string", group: "hero" }),
    defineField({ name: "heroSubhead", type: "text", rows: 4, group: "hero" }),
    defineField({ name: "heroPrimaryCtaLabel", type: "string", group: "hero" }),
    defineField({ name: "heroPrimaryCtaHref", type: "string", group: "hero" }),
    defineField({ name: "heroSecondaryLabel", type: "string", group: "hero" }),
    defineField({ name: "searchPlaceholder", type: "string", group: "hero" }),
    defineField({
      name: "searchExamples",
      title: "Search example chips",
      type: "array",
      of: [{ type: "string" }],
      group: "hero",
      description:
        "Short example questions shown as clickable chips under the search bar.",
    }),

    // Topics section
    defineField({ name: "topicsEyebrow", type: "string", group: "topics" }),
    defineField({ name: "topicsTitle", type: "string", group: "topics" }),
    defineField({
      name: "topicsIntro",
      type: "text",
      rows: 3,
      group: "topics",
    }),

    // How it works
    defineField({ name: "howTitle", type: "string", group: "how" }),
    defineField({ name: "howBody", type: "text", rows: 4, group: "how" }),

    // Trust strip
    defineField({
      name: "trustItems",
      title: "Trust strip items",
      type: "array",
      of: [{ type: "string" }],
      group: "trust",
    }),

    // Quick answers section
    defineField({ name: "quickTitle", type: "string", group: "quick" }),
    defineField({ name: "quickIntro", type: "text", rows: 3, group: "quick" }),
    defineField({ name: "quickCtaLabel", type: "string", group: "quick" }),

    // Newsletter
    defineField({
      name: "newsletterTitle",
      type: "string",
      group: "newsletter",
    }),
    defineField({
      name: "newsletterBody",
      type: "text",
      rows: 3,
      group: "newsletter",
    }),
    defineField({
      name: "newsletterPlaceholder",
      type: "string",
      group: "newsletter",
    }),
    defineField({ name: "newsletterCta", type: "string", group: "newsletter" }),

    // Footer
    defineField({
      name: "missionLine",
      type: "text",
      rows: 3,
      group: "footer",
      description: "The plain-language mission line shown in the footer.",
    }),
    { ...linkArray("footerLinks", "Footer links"), group: "footer" },
    defineField({ name: "footerCopy", type: "string", group: "footer" }),
  ],
  preview: { prepare: () => ({ title: "Homepage & Site content" }) },
});
