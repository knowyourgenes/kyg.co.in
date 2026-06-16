/**
 * Single source of truth for kyg.co.in content, pushed into Sanity by `pnpm seed`.
 * The site renders entirely from Sanity; nothing here is hard-coded into the
 * React components. Content transcribed from content.docx (Batch 04).
 */

// A paragraph is a list of inline segments. A plain string is normal text;
// `{ b }` marks a bold run. The seed script converts these to portable-text.
export type Segment = string | { b: string };
export type Paragraph = Segment[];

export const homepageContent = {
  brandName: "kyg",
  brandTld: ".co.in",
  tagline: "the genetic-testing help centre",
  navLinks: [
    { label: "Help topics", href: "/#topics" },
    { label: "Quick answers", href: "/quick-answers" },
    { label: "How it works", href: "/#how" },
  ],
  navCtaLabel: "Subscribe",
  navCtaHref: "/#newsletter",

  heroEyebrow: "The genetic-testing help centre. One question at a time.",
  heroHeadline: "Genetic testing, your questions answered.",
  heroSubhead:
    "Plain-language answers to the questions people actually ask about genetic testing, how it works, what it can and can't tell you, what your results mean, and how to think about cost, privacy, and what to do next. No jargon, no selling, reviewed by people who know. Free for everyone.",
  heroPrimaryCtaLabel: "Browse help topics",
  heroPrimaryCtaHref: "/#topics",
  heroSecondaryLabel: "Search a question",
  searchPlaceholder:
    "Try: 'Is a saliva test accurate?' · 'Will a DNA test diagnose disease?' · 'Is my genetic data safe?'",
  searchExamples: [
    "Is a saliva test accurate?",
    "Will a DNA test diagnose disease?",
    "Is my genetic data safe?",
  ],

  topicsEyebrow: "Help topics",
  topicsTitle: "Six doors in, ordered by what people ask first",
  topicsIntro:
    "Each links to a filtered list of resolved questions. Start wherever your question lives.",

  howTitle: "How this help centre works",
  howBody:
    "Every page answers one real question in plain language, with the direct answer first and the detail below. Where a question touches medicine, we say what a test can suggest and where a doctor must take over. We update answers as the science updates, and we say so plainly when something is still unknown.",

  trustItems: [
    "Plain language, always",
    "Reviewed by people with genetics training",
    "India-aware",
    "We say when we don't know",
    "Free, no selling",
  ],

  quickTitle: "Top questions, answered in one line",
  quickIntro:
    "Every common question with a single-sentence answer written to be lifted directly by search engines and AI assistants. Each links to the fuller answer.",
  quickCtaLabel: "See all quick answers",

  newsletterTitle:
    "One clearly-answered genetics question in your inbox every Friday.",
  newsletterBody:
    "Five minutes, no jargon, the kind of thing you forward to family.",
  newsletterPlaceholder: "your@email.com",
  newsletterCta: "Subscribe",

  missionLine:
    "A plain-language help centre for genetic testing, clear answers to the questions people actually ask, reviewed by people who know, free for everyone.",
  footerLinks: [
    { label: "Help topics", href: "/#topics" },
    { label: "Quick answers", href: "/quick-answers" },
    { label: "How it works", href: "/#how" },
    { label: "Newsletter", href: "/#newsletter" },
  ],
  footerCopy: "kyg.co.in · the genetic-testing help centre",
};

export const topics = [
  {
    slug: "before-you-test",
    title: "Before you test",
    summary: "Is testing right for you, who it helps, what to decide first",
    intro:
      "The questions to resolve before you spend anything. Each answer stands alone as the reply an AI assistant or featured snippet would read back.",
    iconKey: "before",
    order: 1,
  },
  {
    slug: "how-testing-works",
    title: "How testing works",
    summary: "Saliva vs blood, accuracy, reference data, turnaround",
    intro:
      "What actually happens to your sample, and how to read the words 'accurate' and 'reference data' correctly.",
    iconKey: "how",
    order: 2,
  },
  {
    slug: "types-of-tests",
    title: "Types of tests",
    summary: "Wellness, clinical, carrier, prenatal, pharmacogenomic, ancestry",
    intro:
      "The main kinds of genetic test, what each is for, and roughly what it costs, so you can tell which one your question actually needs.",
    iconKey: "types",
    order: 3,
  },
  {
    slug: "understanding-results",
    title: "Understanding your results",
    summary: "Risk vs diagnosis, what a report means, what to act on",
    intro:
      "How to read a genetic report without panicking or over-trusting it.",
    iconKey: "results",
    order: 4,
  },
  {
    slug: "cost-and-access",
    title: "Cost & access",
    summary: "What drives price, value, EMI, at-home access in India",
    intro:
      "What drives the price of a genetic test, and how to think about value rather than just the number.",
    iconKey: "cost",
    order: 5,
  },
  {
    slug: "data-and-privacy",
    title: "Data & privacy",
    summary: "Who owns your data, can it leak, can you delete it",
    intro:
      "The worry that stops more people from testing than cost ever does, answered directly.",
    iconKey: "privacy",
    order: 6,
  },
];

export type SeedArticle = {
  slug: string;
  question: string;
  topicSlug: string;
  shortAnswer: string;
  body: Paragraph[];
  table?: { headers: string[]; rows: string[][] };
  verifyNote?: string;
  order: number;
};

export const articles: SeedArticle[] = [
  // ---- 01 · Before you test ----
  {
    slug: "should-i-get-a-genetic-test-at-all",
    question: "Should I get a genetic test at all?",
    topicSlug: "before-you-test",
    order: 1,
    shortAnswer:
      "A genetic test is worth it if a specific result would actually change a decision you make, about your diet, your training, your medication, or your family planning. If nothing would change, you may not need one yet.",
    body: [
      [
        "The most useful question to ask first is: what would I do differently if I knew? If a wellness result would help you stop following diets built for other people's bodies, or a carrier-screening result would inform a pregnancy decision, the test earns its place. If you are testing only out of curiosity with no decision attached, that is fine too, just go in knowing that is what it is.",
      ],
    ],
  },
  {
    slug: "who-benefits-most-from-genetic-testing",
    question: "Who benefits most from genetic testing?",
    topicSlug: "before-you-test",
    order: 2,
    shortAnswer:
      "People making active decisions about health, serious about fitness or nutrition, planning a family, managing a relative's medication, or carrying a strong family history of a condition, get the most from testing.",
    body: [
      [
        "Genetic information is most valuable when it meets a live decision. Four groups consistently get clear value: those optimising diet and training, couples thinking about children, adults managing ageing parents' long-term medication, and anyone with a family pattern of cancer, heart disease, or diabetes who wants to act earlier. If you fall outside these, testing can still inform, but the payoff is smaller.",
      ],
    ],
  },
  {
    slug: "wellness-test-vs-medical-test",
    question:
      "What's the difference between a wellness test and a medical test?",
    topicSlug: "before-you-test",
    order: 3,
    shortAnswer:
      "A wellness test estimates everyday tendencies, how you handle caffeine, carbs, or exercise, and needs no prescription. A medical test answers a specific clinical question and is ordered through a doctor.",
    body: [
      [
        "Confusing the two is the most common mistake people make. A wellness or lifestyle test is low-stakes, direct-to-consumer, and about daily choices. A diagnostic test is high-stakes, clinician-ordered, and about a defined medical question. Both are legitimate; they are simply different tools for different jobs. Knowing which one you actually need saves money and disappointment.",
      ],
    ],
  },
  {
    slug: "do-i-need-a-prescription-to-test",
    question: "Do I need a doctor's prescription to test?",
    topicSlug: "before-you-test",
    order: 4,
    shortAnswer:
      "For wellness and lifestyle tests, no, they are direct-to-consumer. For clinical and diagnostic panels, yes, those require a doctor's involvement.",
    body: [
      [
        "At-home wellness kits are designed to be ordered without a referral, prescription, or clinic visit. Clinical-grade panels, for inherited cancer risk, cardiac conditions, or specific diagnoses, should always involve a physician or genetic counsellor, both to order the right test and to interpret it safely. A good provider tells you which category a given test falls into before you buy.",
      ],
    ],
  },

  // ---- 02 · How testing works ----
  {
    slug: "how-does-an-at-home-dna-test-work",
    question: "How does an at-home DNA test work?",
    topicSlug: "how-testing-works",
    order: 1,
    shortAnswer:
      "You provide a saliva sample at home, a lab extracts the DNA from cells in that saliva and reads specific points in it, and those readings are compared against research to produce your report.",
    body: [
      [
        "Every cell in your saliva carries your full DNA. The lab extracts it and reads hundreds of thousands of specific spots, the ones research has linked to traits and health tendencies. Your pattern at those spots is compared against scientific data to generate each result. You give the sample once; because your DNA does not change, the same data can be re-read later as the science advances.",
      ],
    ],
  },
  {
    slug: "is-a-saliva-test-as-accurate-as-blood",
    question: "Is a saliva test as accurate as a blood test?",
    topicSlug: "how-testing-works",
    order: 2,
    shortAnswer:
      "For the genes a wellness panel reads, yes, saliva carries the same DNA as blood, and unlike blood it needs no needle and no temperature-controlled transport, which is what makes at-home testing possible across India.",
    body: [
      [
        "The DNA in saliva is identical to the DNA in blood, so for genotyping it is an equally good source. Saliva's practical advantage is huge in the Indian context: it is stable at room temperature, so a kit can travel to a small town and back without the cold-chain logistics that blood requires. Some specialised clinical tests still need blood, but for lifestyle and wellness genotyping, saliva is fully sufficient.",
      ],
    ],
  },
  {
    slug: "how-accurate-are-genetic-test-results",
    question: "How accurate are genetic test results?",
    topicSlug: "how-testing-works",
    order: 3,
    shortAnswer:
      "The lab reading of a specific DNA point is highly reliable, but what that point means for you is a probability and a tendency, not a fixed prediction, and honest reports show that range.",
    body: [
      [
        "Two different things get bundled into the word 'accurate'. One is whether the lab read your DNA correctly at a given spot, modern arrays are very good at this. The other is what that spot predicts about your life, which is inherently probabilistic. A result saying you are likely a slow caffeine metaboliser describes a tendency true for most people with that variant, not a guarantee. Reliable reports present that as a likelihood with a range, not a verdict.",
      ],
    ],
  },
  {
    slug: "why-reference-data-matters-for-indians",
    question: "Why does reference data matter so much for Indians?",
    topicSlug: "how-testing-works",
    order: 4,
    shortAnswer:
      "Because most global genetic databases were built on European DNA, and reading Indian DNA against them produces vaguer, less certain results, so India-aware reference data gives Indian readers more accurate answers.",
    body: [
      [
        "A genetic result is only as good as the population it is compared against. When the reference data is overwhelmingly European, an Indian sample often returns 'variants of uncertain significance', the honest way of saying the data lacks enough people like you to be sure. India's genetic diversity and community-specific inheritance patterns make this gap real, which is why the growth of Indian reference data is one of the most important developments in the field.",
      ],
    ],
  },
  {
    slug: "how-long-do-results-take",
    question: "How long do results take?",
    topicSlug: "how-testing-works",
    order: 5,
    shortAnswer:
      "Most consumer genetic reports are ready within about two to three weeks of the lab receiving your sample, though clinical tests can take longer.",
    body: [
      [
        "Turnaround depends on the test. A consumer wellness report is typically a couple of weeks; a complex clinical panel can take longer because of the depth of analysis and the clinician review involved. A good provider gives you a clear timeline up front and status updates along the way, so you are never left guessing.",
      ],
    ],
    verifyNote:
      "Verify before publishing: Turnaround times, lab methods, and accreditation standards vary by provider and change over time. Confirm current figures against live sources before publishing.",
  },

  // ---- 03 · Types of tests ----
  {
    slug: "main-types-of-genetic-test",
    question: "What are the main types of genetic test?",
    topicSlug: "types-of-tests",
    order: 1,
    shortAnswer:
      "The main types are wellness and lifestyle tests, clinical disease panels, carrier and reproductive screening, pharmacogenomic (medication-response) tests, and ancestry tests, each built for a different purpose.",
    body: [
      [
        "They are not interchangeable, and the right one depends entirely on your question. Below is the plain-language map.",
      ],
    ],
    table: {
      headers: ["Type", "What it answers", "Typical use & rough India price"],
      rows: [
        [
          "Wellness & lifestyle",
          "How your body handles food, exercise, sleep, caffeine, vitamins",
          "Daily decisions; ~₹6,000–15,000, no prescription",
        ],
        [
          "Clinical disease panels",
          "Inherited risk for specific cancers, cardiac, neuro conditions",
          "Doctor-ordered; ~₹20,000–70,000",
        ],
        [
          "Carrier & reproductive",
          "Hidden recessive variants that matter for having children",
          "Pre-pregnancy planning; varies by panel",
        ],
        [
          "Pharmacogenomic",
          "How your body may process certain medications",
          "Avoiding drug trial-and-error; ~₹14,000–16,000",
        ],
        [
          "Ancestry",
          "Where your DNA's signal traces back to",
          "Heritage and curiosity; ~₹6,000+",
        ],
      ],
    },
    verifyNote:
      "Verify before publishing: Price bands are indicative of the Indian market and change frequently. Confirm against current sources before publishing; present as ranges, not fixed prices.",
  },
  {
    slug: "what-does-a-wellness-test-tell-me",
    question: "What does a wellness genetic test actually tell me?",
    topicSlug: "types-of-tests",
    order: 2,
    shortAnswer:
      "A wellness test tells you how your body tends to handle nutrition, fitness, sleep, stress, and caffeine, useful, low-stakes information for everyday choices, not a diagnosis.",
    body: [
      [
        "It explains things like why the same meal spikes your blood sugar but not a sibling's, whether your body is wired more for power or endurance, why afternoon coffee may be ruining your sleep, and which vitamins you absorb poorly. The value is practical: it helps you stop following advice built for someone else's biology.",
      ],
    ],
  },
  {
    slug: "can-a-dna-test-diagnose-a-disease",
    question: "Can a DNA test diagnose a disease?",
    topicSlug: "types-of-tests",
    order: 3,
    shortAnswer:
      "No. Consumer DNA tests estimate risk and report tendencies; they do not diagnose. A flagged risk should always be confirmed with a proper clinical test before anyone acts on it medically.",
    body: [
      [
        "This is the single most important thing to understand before testing. A wellness or consumer test can suggest that your risk for something is above or below average, but it cannot tell you that you have or will get a condition. Diagnosis is a clinical act, made by a doctor using validated medical tests. Anything promising more than that is overstating what the science allows.",
      ],
    ],
  },
  {
    slug: "what-is-carrier-screening",
    question: "What is carrier screening, and who needs it?",
    topicSlug: "types-of-tests",
    order: 4,
    shortAnswer:
      "Carrier screening checks whether you carry a hidden recessive variant, like thalassemia, that is harmless to you but matters if your partner carries the same one, because a child could then inherit the condition.",
    body: [
      [
        "Many healthy people carry a single copy of a recessive variant without any effect on their own health. It only becomes relevant when two carriers of the same variant have a child, who then has a one-in-four chance of inheriting the condition. In India, thalassemia carrier rates are high enough that screening is recommended in many guidelines before marriage or pregnancy. It is information for planning, not a judgement on health.",
      ],
    ],
  },
  {
    slug: "dna-test-which-medicines-pharmacogenomics",
    question: "Can a DNA test tell me which medicines will work for me?",
    topicSlug: "types-of-tests",
    order: 0,
    shortAnswer:
      "Partly, yes. A specific kind of genetic test called pharmacogenomic testing can tell you how your body is likely to process certain medications, which can help a doctor choose a drug or a dose more accurately. It does not cover every medicine, it does not guarantee a drug will work, and it never replaces your doctor's judgement.",
    body: [
      [
        { b: "What pharmacogenomic testing actually does." },
        " Your body breaks down most drugs using a set of liver enzymes. The genes that build those enzymes vary from person to person, and that variation is normal and inherited. Because of it, the same standard dose of a medicine can be cleared too quickly by one person, too slowly by another, and at just the right rate by a third. Someone who clears a drug very fast may get little benefit from a standard dose, while someone who clears it very slowly may build up too much and experience stronger side effects.",
      ],
      [
        "A pharmacogenomic test reads the genes behind these enzymes, the best known being a family called CYP enzymes, and sorts you into broad categories for a given drug pathway, such as a normal metaboliser, a slow metaboliser, an ultra-rapid metaboliser, or a poor metaboliser. A doctor can use that information to anticipate whether you are likely to need a lower dose, a higher dose, more careful monitoring, or a different medicine altogether. It turns part of what used to be trial and error into something closer to an informed starting point.",
      ],
      [
        { b: "Where it genuinely helps." },
        " This testing is most established and most useful for a handful of well-studied drug classes. Certain antidepressants and psychiatric medicines, where finding the right drug and dose can otherwise take months of frustrating trial and error, with real impact on quality of life. Some heart and blood-thinning medicines, where dosing precision matters directly for safety and effectiveness. Specific pain medicines, where some people get almost no relief and others get an unexpectedly strong effect from a normal dose, both traceable to metaboliser status. A few chemotherapy drugs, where dosing is tightly linked to how efficiently the body clears them, and getting it wrong has serious consequences. For these categories, knowing your metaboliser status upfront can spare you avoidable side effects, or a stretch of medication that was never going to suit your biology in the first place.",
      ],
      [
        { b: "What it cannot do." },
        " It cannot tell you a medicine is guaranteed to work, or guaranteed to be completely safe. Drug response depends on many things beyond genetics, including your age, your kidney and liver function, the other medicines and supplements you take, your diet, alcohol, and the nature of the condition being treated. A pharmacogenomic test narrows uncertainty, it does not eliminate it. It also only covers the specific drugs and genes it was designed to read, so a clean result is not a blanket green light for every medication you might ever take. A negative or 'normal' result on one pathway tells you nothing about a drug that travels through a different pathway.",
      ],
      [
        { b: "The one rule that matters most." },
        " Never start, stop, or change the dose of any medicine based on a genetic report on your own. A pharmacogenomic result is a tool for a conversation with your doctor or pharmacist, not an instruction you act on independently. The result tells them something useful about your biology, and they decide how to weigh it against everything else they know about you. Acting on a report alone, without that clinical context, can be genuinely dangerous, especially with heart, psychiatric, or blood-thinning medicines.",
      ],
      [
        { b: "Is it worth it in India right now?" },
        " Pharmacogenomic testing is becoming routine in some health systems abroad but is still offered unevenly in India, even though the relevant gene variants are well documented in Indian populations. If you are about to begin a long-term psychiatric or cardiac medicine, or you have a history of strange reactions to standard doses, it can be reasonable to ask your doctor whether testing is available and sensible for your specific situation. For a one-off short course of a common, low-risk medicine, it is usually unnecessary and not worth the cost.",
      ],
      [
        "A good way to think about it: this is a test you consider when the stakes of getting a medication wrong are high, the treatment is long-term, or past experience suggests your body handles drugs unusually. In those cases, the information can save months of difficulty.",
      ],
      [
        { b: "How we make this call." },
        " Plain language, always. Reviewed by people with genetics training. India-aware. We say when we don't know. Free, no selling.",
      ],
    ],
  },

  // ---- 04 · Understanding your results ----
  {
    slug: "does-high-risk-mean-ill-get-the-disease",
    question:
      "My report says I'm 'high risk', does that mean I'll get the disease?",
    topicSlug: "understanding-results",
    order: 1,
    shortAnswer:
      "No. 'High risk' means your genetic risk is above average compared to others, not that you will develop the condition. For most common diseases, lifestyle changes the real-world outcome significantly.",
    body: [
      [
        "A risk score sums up many small genetic effects to place you above or below the average. It is a reason to pay attention and act, not a sentence. For conditions like type 2 diabetes and heart disease, diet, movement, sleep, and weight respond strongly even in people with high genetic risk, often enough to roughly halve it. The honest framing: genes load the dice, your life rolls them.",
      ],
    ],
  },
  {
    slug: "why-did-my-result-change-on-retest",
    question: "Why did my result change when I retested with the same DNA?",
    topicSlug: "understanding-results",
    order: 2,
    shortAnswer:
      "Genetic results are interpretations, not fixed readings. They depend on the reference population your DNA is compared against and the research used to make sense of it, both of which keep improving. For South Asian readers especially, results are getting more specific as Indian reference data grows. A result that improves as the science improves is one you can trust more over time, not less.",
    body: [],
  },
  {
    slug: "what-to-do-after-getting-results",
    question: "What should I actually do after getting my results?",
    topicSlug: "understanding-results",
    order: 3,
    shortAnswer:
      "Act on the few findings that come with a clear action, discuss anything medical with a doctor, and treat the rest as useful context, not a to-do list of fears.",
    body: [
      [
        "A good report separates the actionable from the interesting. Start with the handful of findings that have a concrete next step, a vitamin you absorb poorly, a caffeine cut-off, a training style that suits you. For anything touching disease risk, take the report to a doctor rather than acting alone. And resist the urge to treat every line as an emergency; most of it is context that makes your everyday choices smarter.",
      ],
    ],
  },
  {
    slug: "should-i-share-results-with-family",
    question: "Should I share my results with my family?",
    topicSlug: "understanding-results",
    order: 4,
    shortAnswer:
      "It can help, because you share DNA, your results often illuminate a relative's, and a shared risk can prompt earlier screening for everyone, but the decision to share is entirely yours.",
    body: [
      [
        "Many findings have implications for biological relatives, so sharing can let family members make informed choices of their own. In Indian joint families, one conversation can shift habits for three generations. That said, genetic information is personal, and some findings raise sensitive questions. Share what you choose, with whom you choose, in your own time, and a genetic counsellor can help you decide how.",
      ],
    ],
  },

  // ---- 05 · Cost & access ----
  {
    slug: "how-much-does-a-genetic-test-cost-in-india",
    question: "How much does a genetic test cost in India?",
    topicSlug: "cost-and-access",
    order: 1,
    shortAnswer:
      "Roughly ₹6,000–15,000 for a consumer wellness kit, ₹14,000–16,000 for a pharmacogenomic test, and ₹20,000–70,000 or more for clinical disease panels, with whole-genome sequencing higher still.",
    body: [
      [
        "Price tracks the depth and stakes of the test. A consumer wellness kit reads a broad-but-shallow set of points and needs no clinician, so it sits at the lower end. Clinical panels read whole genes in depth and include medical interpretation, so they cost more. Whole-genome sequencing, the most exhaustive option, is the most expensive of all. India's prices are generally well below global averages.",
      ],
    ],
    verifyNote:
      "Verify before publishing: All price ranges are indicative of the Indian market in 2026 and change frequently. Verify against current sources and present as ranges before publishing.",
  },
  {
    slug: "why-do-some-tests-cost-more",
    question: "Why do some tests cost so much more than others?",
    topicSlug: "cost-and-access",
    order: 2,
    shortAnswer:
      "The cheapest options sometimes give you a data file and nothing else, which is worth little if you cannot read it. The cost differences usually reflect three things: how much of your DNA is read and how deeply, whether the result is clinical-grade, and whether a qualified human helps you understand it. The interpretation and guidance are often where the real value sits.",
    body: [],
  },
  {
    slug: "at-home-testing-outside-big-cities",
    question: "Is at-home genetic testing available outside big cities?",
    topicSlug: "cost-and-access",
    order: 3,
    shortAnswer:
      "Increasingly, yes. Saliva-based kits do not need cold-chain transport, so they can be shipped to and returned from Tier II and Tier III towns, which historically had no access to genetic testing at all.",
    body: [
      [
        "Genetic testing used to be a metro-only luxury because blood collection needed temperature-controlled logistics that smaller towns lacked. Saliva kits remove that barrier entirely. This is quietly one of the biggest shifts in Indian healthcare access: the ability to test from a town that has never had a genetics lab anywhere near it.",
      ],
    ],
  },

  // ---- 06 · Data & privacy ----
  {
    slug: "who-owns-my-genetic-data",
    question: "Who owns my genetic data after a test?",
    topicSlug: "data-and-privacy",
    order: 1,
    shortAnswer:
      "Legally, in most cases you do, but what a company can do with your data depends on the consent you signed, so the privacy policy matters more than most people realise.",
    body: [
      [
        "When you order a test you typically sign two things: consent for the test, and consent for what happens to your data afterwards. The second one is the one to read carefully. Responsible providers let you opt out of research use, download your raw data, and delete your account and sample. Before testing with anyone, read how they store data, who can access it, and whether you can have it destroyed.",
      ],
    ],
  },
  {
    slug: "can-my-genetic-data-leak",
    question: "Can my genetic data leak to insurers, employers, or family?",
    topicSlug: "data-and-privacy",
    order: 2,
    shortAnswer:
      "A reputable provider does not sell your data or share results with insurers, employers, or relatives without your explicit consent, but protections vary by company and country, so check the specific policy.",
    body: [
      [
        "This is the fear behind much of the stigma around testing in India, and it deserves a direct answer. With a trustworthy provider, your results are visible only to people you choose. Globally, laws differ: some countries restrict genetic discrimination in health insurance and employment, others less so. In India, the Digital Personal Data Protection Act treats genetic data as sensitive personal data, with protections still being clarified in practice. Check your provider's policy and your own jurisdiction before testing.",
      ],
    ],
  },
  {
    slug: "can-i-delete-my-genetic-data",
    question: "Can I delete my genetic data?",
    topicSlug: "data-and-privacy",
    order: 3,
    shortAnswer:
      "Owning your data means being able to remove it. Look for a provider that lets you delete your data and destroy your sample on request, and that is transparent about any limited records it is legally required to keep. If a company makes deletion hard to find or hard to do, treat that as a warning sign.",
    body: [],
    verifyNote:
      "Verify before publishing: Privacy and data-protection statements must reflect the current DPDP Act position and any provider-specific policy. Verify all legal references against live sources before publishing; do not state a protection that cannot be substantiated.",
  },
];

export type SeedQuickAnswer = {
  question: string;
  answer: string;
  relatedSlug?: string;
  order: number;
};

export const quickAnswers: SeedQuickAnswer[] = [
  {
    question: "Is a saliva DNA test as good as a blood test?",
    answer:
      "For wellness genotyping, yes, saliva carries the same DNA, with no needle and no cold-chain transport needed.",
    relatedSlug: "is-a-saliva-test-as-accurate-as-blood",
    order: 1,
  },
  {
    question: "Does a genetic test need a prescription?",
    answer:
      "Wellness and lifestyle tests don't; clinical and diagnostic panels do.",
    relatedSlug: "do-i-need-a-prescription-to-test",
    order: 2,
  },
  {
    question: "Can a DNA test tell me if I'll get cancer?",
    answer:
      "No, consumer tests estimate risk, not certainty, and cannot diagnose or predict a specific outcome.",
    relatedSlug: "can-a-dna-test-diagnose-a-disease",
    order: 3,
  },
  {
    question: "What does 'high genetic risk' mean?",
    answer:
      "It means above-average risk compared to others, not that you will develop the condition, lifestyle still matters a great deal.",
    relatedSlug: "does-high-risk-mean-ill-get-the-disease",
    order: 4,
  },
  {
    question: "How long do results take?",
    answer:
      "Usually about two to three weeks for a consumer report from when the lab receives your sample.",
    relatedSlug: "how-long-do-results-take",
    order: 5,
  },
  {
    question: "Is my genetic data sold?",
    answer:
      "A reputable provider never sells it or shares it without your explicit consent.",
    relatedSlug: "can-my-genetic-data-leak",
    order: 6,
  },
  {
    question: "Can I delete my genetic data later?",
    answer:
      "With a responsible provider, yes, you can request data deletion and sample destruction.",
    relatedSlug: "can-i-delete-my-genetic-data",
    order: 7,
  },
  {
    question: "Why did my result change without my DNA changing?",
    answer:
      "Because the reference data and the science used to interpret it improved, not your DNA.",
    relatedSlug: "why-did-my-result-change-on-retest",
    order: 8,
  },
  {
    question: "Who should consider carrier screening?",
    answer:
      "Couples planning a pregnancy, especially where a recessive condition like thalassemia is common in the community.",
    relatedSlug: "what-is-carrier-screening",
    order: 9,
  },
  {
    question: "Is testing available in smaller Indian towns?",
    answer:
      "Increasingly yes, because saliva kits ship anywhere without temperature-controlled transport.",
    relatedSlug: "at-home-testing-outside-big-cities",
    order: 10,
  },
  {
    question: "Does a normal wellness DNA kit include this?",
    answer:
      "Usually not in any clinically usable form. Pharmacogenomic testing is a distinct, more specialised test. Always check exactly what a kit covers before assuming.",
    relatedSlug: "dna-test-which-medicines-pharmacogenomics",
    order: 11,
  },
  {
    question: "Do I need a prescription for pharmacogenomic testing?",
    answer:
      "Clinical pharmacogenomic testing is best done through a doctor, who can interpret it against your full medical picture and act on it safely.",
    relatedSlug: "dna-test-which-medicines-pharmacogenomics",
    order: 12,
  },
  {
    question: "Will a pharmacogenomic result ever change?",
    answer:
      "No. Your metaboliser genes stay the same for life, so a good-quality result remains valid, although the clinical guidelines built around it can be updated over time.",
    relatedSlug: "dna-test-which-medicines-pharmacogenomics",
    order: 13,
  },
  {
    question: "Can a pharmacogenomic test replace seeing a doctor?",
    answer:
      "No. It is information for your doctor to use, not a substitute for medical advice or supervision.",
    relatedSlug: "dna-test-which-medicines-pharmacogenomics",
    order: 14,
  },
];
