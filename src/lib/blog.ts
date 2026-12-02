export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string; author: string; source: string }
  | { type: "image"; src: string; alt: string; caption: string }
  | { type: "list"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  date: string;
  dateLabel: string;
  readTime: string;
  author: string;
  heroImage: string;
  heroAlt: string;
  blocks: BlogBlock[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "spring-garden-checklist-armadale",
    title: "The Spring Garden Checklist for Armadale & the Perth Hills",
    description:
      "A simple, seasonal to-do list for lawns, beds, hedges and retic around Armadale and Byford — from mowing heights to mulching before the summer heat.",
    excerpt:
      "Spring sets up the whole summer. Here is the checklist Nicky works through on local gardens — and the jobs worth booking before the heat arrives.",
    date: "2026-12-01",
    dateLabel: "December 1, 2026",
    readTime: "4 min read",
    author: "Nicky",
    heroImage: "/assets/work/mowing-edging.jpg",
    heroAlt:
      "Freshly mowed and edged lawn on a verge with a clean garden bed alongside",
    blocks: [
      {
        type: "paragraph",
        text: "Spring around Armadale is short and busy: warm days, cool nights, weeds racing and lawns suddenly growing an inch a week. Get the basics done early and the garden sails into summer. Leave it too late and every job is twice as hard in December.",
      },
      { type: "heading", text: "Lawns: mow a little higher than you think" },
      {
        type: "paragraph",
        text: "In spring, set the mower a notch higher than you would in winter. Longer blades shade the soil, which keeps moisture in and stress down when the first hot spell hits. Edge the lawn at the same time so runners don't creep into garden beds — a clean edge is the quickest way to make a whole frontage look cared for.",
      },
      {
        type: "image",
        src: "/assets/work/mulch-mowing-huntingdale.jpg",
        alt: "Before and after mulch mowing a thick lawn in Huntingdale",
        caption:
          "A regular mow with the right height keeps a lawn thick and weed-resistant through spring.",
      },
      { type: "heading", text: "Beds: weed by hand before you mulch" },
      {
        type: "paragraph",
        text: "Mulch only works when the bed underneath is clean. Pull weeds by hand first — roots and all — then top up with a coarse mulch. A 5–7 cm layer cools the soil, holds moisture and hides bare ground. Around Armadale, doing this in late spring is the single best defence against a summer of watering.",
      },
      {
        type: "list",
        items: [
          "Hand weed beds before laying new mulch",
          "Top up mulch to 5–7 cm over the roots",
          "Check retic heads are straight and unblocked",
          "Trim hedges while growth is still soft",
          "Prune spring-flowering shrubs after they finish, not during",
        ],
      },
      { type: "heading", text: "Retic: one quick test saves weeks of watering" },
      {
        type: "paragraph",
        text: "Run each station for a minute and walk the garden. Look for broken heads, sprinklers spraying the fence and dry patches that never get hit. Fixing a single misaligned head can cut water use noticeably — and a lawn that gets even coverage is far easier to keep alive in February.",
      },
      {
        type: "quote",
        text: "Nicky does lawn mowing, edging, and meticulous hand weeding — handling it all with great care. She whipped my verge into shape, installed pine bark mulch, checked my retic sprinklers, and provides customized garden tips constantly.",
        author: "Jess",
        source: "Google review",
      },
      { type: "heading", text: "Hedges and natives: light trims, not haircuts" },
      {
        type: "paragraph",
        text: "Spring growth is soft, so hedges cut cleanly now. Trim little and often rather than letting a hedge bolt and then cutting deep into old wood. For WA natives like grevilleas and bottlebrushes, a light prune after flowering keeps them dense — and go easy on the fertiliser, which can knock natives around.",
      },
      {
        type: "paragraph",
        text: "If spring has already got away from you, that's fine. A one-off tidy-up — mow, edges, beds and mulch — resets the garden, and regular visits can keep it there. Call or text 0497 660 768 to book a spring tidy-up around Armadale, Byford or the Perth Hills.",
      },
    ],
  },
  {
    slug: "retic-ready-for-perth-summer",
    title: "Getting Your Retic Ready for a Perth Summer",
    description:
      "How to test, adjust and schedule garden retic before summer in Armadale and the Perth Hills — coverage, mulch, watering days and the mistakes that waste water.",
    excerpt:
      "Perth summers punish thirsty gardens. A few small retic checks in spring make the difference between a healthy garden and a daily watering battle.",
    date: "2026-11-26",
    dateLabel: "November 26, 2026",
    readTime: "4 min read",
    author: "Nicky",
    heroImage: "/assets/work/native-garden-maddington.jpg",
    heroAlt:
      "Mulched native garden bed in Maddington with established waterwise plants along a fence",
    blocks: [
      {
        type: "paragraph",
        text: "Every summer, the same calls come in: lawns browning off, beds dried out, sprinklers watering the fence. Under Perth's watering roster, sprinklers run on set days — which makes every minute they run count. Small fixes now mean a garden that copes when the heat ramps up.",
      },
      { type: "heading", text: "Start with a walk-through test" },
      {
        type: "paragraph",
        text: "Turn on each station and walk it while it runs. You're looking for four things: coverage, spray direction, leaks and timing. Sprinklers that hit paths or fences are water wasted; heads that don't pop up fully mean pressure issues; a soggy patch suggests a leak in the line.",
      },
      {
        type: "list",
        items: [
          "Straighten leaning sprinkler heads",
          "Replace cracked heads and blocked nozzles",
          "Adjust sprays so water lands on garden, not paving",
          "Run each zone long enough to reach plant roots",
          "Check the controller matches the current roster days",
        ],
      },
      { type: "heading", text: "Mulch is irrigation too" },
      {
        type: "paragraph",
        text: "Bare soil in January can hit temperatures that fry shallow roots. A good layer of coarse mulch keeps soil cooler and dramatically reduces evaporation. It is the cheapest irrigation you will ever buy — and it makes hand watering go twice as far when you do need it.",
      },
      {
        type: "image",
        src: "/assets/work/native-garden-maddington.jpg",
        alt: "Freshly mulched native garden bed with plants spaced along a fence line",
        caption:
          "Mulch over a clean bed holds moisture and protects roots from Perth's summer heat.",
      },
      { type: "heading", text: "Deep and less often beats a daily sprinkle" },
      {
        type: "paragraph",
        text: "Short daily waterings encourage shallow, fragile roots. Longer runs on the roster days push water deeper, so plants draw on moisture for longer between cycles. The same rule applies to lawns: a soak twice a week on your allocated days beats a light daily spray every time.",
      },
      {
        type: "quote",
        text: "Nicky quickly spotted that the retic needed adjusting. She checked my retic sprinklers and provides customized garden tips constantly. Having Nicky makes a massive difference.",
        author: "Jess",
        source: "Google review",
      },
      {
        type: "paragraph",
        text: "If you would rather have someone else do the walk-around, Nicky checks retic as part of garden maintenance visits around Armadale, Byford and the surrounding suburbs. Call or text 0497 660 768 and we will make sure the garden is summer-ready.",
      },
    ],
  },
  {
    slug: "native-gardens-perth-hills",
    title: "Native Gardens That Thrive in the Perth Hills",
    description:
      "Why WA natives suit Armadale gardens — the plants that work, how to prepare the soil and mulch, and how to plan a waterwise native bed that looks good all year.",
    excerpt:
      "Natives are not just low-maintenance — done right, a native garden is the most beautiful thing on the street. Here is how to plan one for local soil and weather.",
    date: "2026-11-21",
    dateLabel: "November 21, 2026",
    readTime: "5 min read",
    author: "Nicky",
    heroImage: "/assets/work/garden-setup-armadale.jpg",
    heroAlt:
      "New native garden bed in Armadale with stone edging, fresh mulch and young plants",
    blocks: [
      {
        type: "paragraph",
        text: "Armadale and the Perth Hills are native-plant country. Grevilleas, kangaroo paws and banksias evolved here — they handle the hot, dry summers and the heavy winter rain far better than most imports. A native bed done well is also lower maintenance and brings the birds back.",
      },
      { type: "heading", text: "Choose plants that suit your soil" },
      {
        type: "paragraph",
        text: "Hills soils vary: some blocks are sandy, others sit on clay or gravel. The right plant list starts with the soil. Free-draining natives such as banksias and grevilleas hate sitting wet; lilly pillys and bottlebrushes cope with heavier ground. Check what is already thriving on your street — it is the best local advice you will find.",
      },
      {
        type: "list",
        items: [
          "Grevilleas — flowers and bird habitat, many sizes",
          "Kangaroo paws — colour, pollinator-friendly, loves sun",
          "Bottlebrush (Callistemon) — fast screening, tolerant",
          "Westringia — hardy, tidy hedging substitute",
          "Dianella and native grasses — fill gaps, soft texture",
          "Lilly pilly — glossy screen for clay-leaning soils",
        ],
      },
      { type: "heading", text: "Plant in autumn or spring, mulch deeply" },
      {
        type: "paragraph",
        text: "Autumn gives new plants a whole wet season to establish; early spring is the second-best window. Either way, mulch immediately — a coarse, chunky mulch that lets water through, not a fine compost that keeps moisture against the stems. Keep mulch away from the trunk and water the first summer until the roots are down.",
      },
      {
        type: "image",
        src: "/assets/work/garden-setup-armadale.jpg",
        alt: "Completed native garden set-up with stone border, mulched bed and young native plants",
        caption:
          "Stone edging, native plants and a deep mulch layer — a garden designed for Perth summers.",
      },
      { type: "heading", text: "Plan for the grown size, not the pot size" },
      {
        type: "paragraph",
        text: "The most common native-garden mistake is planting too close. Read the mature spread on the label and give every plant room. A sparse start looks bare for a season, then fills out beautifully — whereas overcrowded plantings shade each other out and end up leggy and stressed.",
      },
      {
        type: "quote",
        text: "Nicky has just completed a major update of our native garden. Pruning, clean up, replanting, and she will be responsible for the ongoing garden maintenance. Very professional, diligent, reliable and friendly.",
        author: "Graham Holman",
        source: "Google review",
      },
      {
        type: "paragraph",
        text: "Planning a native garden or a makeover on an existing bed? Nicky can walk your block, talk through plants that suit the soil and set up a waterwise plan. Call or text 0497 660 768.",
      },
    ],
  },
  {
    slug: "end-of-lease-garden-tidy",
    title: "End-of-Lease Garden Tidy-Ups: Getting Your Bond Back",
    description:
      "What property managers look for at the end-of-lease garden inspection in Perth — lawns, edges, weeds, green waste and when to book a tidy-up around Armadale.",
    excerpt:
      "The garden is one of the last things checked before a bond is refunded — and one of the easiest to get wrong. Here is the checklist that passes inspection.",
    date: "2026-11-16",
    dateLabel: "November 16, 2026",
    readTime: "3 min read",
    author: "Nicky",
    heroImage: "/assets/work/end-of-lease-clean.jpg",
    heroAlt:
      "Before and after an end-of-lease backyard clean-up with overgrown beds cleared and lawn tidy",
    blocks: [
      {
        type: "paragraph",
        text: "Moving out is a rush, and the garden is usually the last thing on the list. But property managers inspect it closely: lawns, edges, weeds and rubbish are all part of the condition report. A garden left overgrown can hold up a bond refund or come off it.",
      },
      { type: "heading", text: "What the inspection looks for" },
      {
        type: "paragraph",
        text: "Most inspections come down to the same handful of items. Lawns cut and edged. Garden beds free of weeds. Paths and driveways clear. No green waste piled anywhere. Nothing dead planted at the wrong time. Hedge heights roughly where they were when you moved in.",
      },
      {
        type: "list",
        items: [
          "Lawns mowed and edges freshly cut",
          "Garden beds hand weeded",
          "Hedges and shrubs tidy, not overgrown",
          "Paths and paving cleared and swept",
          "All clippings and green waste taken away",
        ],
      },
      { type: "heading", text: "Book before the final inspection, not after" },
      {
        type: "paragraph",
        text: "The single best tip: book the tidy-up for 1–2 days before the final inspection, then keep the garden watered until you hand back the keys. A dry, stressed lawn can brown off quickly in a Perth heatwave — and a lawn that was mown a month ago will not be inspection-ready.",
      },
      {
        type: "image",
        src: "/assets/work/whipper-snipping-weeds.jpg",
        alt: "Before and after whipper snipping overgrown weeds back to bare ground",
        caption:
          "Overgrown yards are reclaimed fast with a full cut-back, rake and clean-up.",
      },
      {
        type: "quote",
        text: "Nicky is fantastic. Friendly, and the job was completed masterfully. I cannot recommend enough.",
        author: "Aaron Angel",
        source: "Google review",
      },
      { type: "heading", text: "It's not just about the lawn" },
      {
        type: "paragraph",
        text: "Tenants often forget the side access, the back of the shed, or the verge. Those are exactly the spaces where neglect shows — weeds in the gravel, leaf litter against the fence, branches that were never picked up. A thorough tidy-up covers all of it, front to back.",
      },
      {
        type: "paragraph",
        text: "Moving out around Armadale, Byford or Thornlie? Call or text 0497 660 768 to book an end-of-lease tidy-up — ideally a day or two before the inspection.",
      },
    ],
  },
  {
    slug: "local-women-owned-gardener-trust",
    title: "A Local Woman in Your Garden: What to Expect When You Book Nicky",
    description:
      "Booking a gardener is an act of trust. What it means to work with a women-owned, LGBTQ+ friendly local gardener — and how support services fit in for clients who need a hand beyond the garden.",
    excerpt:
      "Inviting someone into your garden means inviting them into your space. Here is the kind of experience Nicky's clients describe — and what support services can add.",
    date: "2026-11-10",
    dateLabel: "November 10, 2026",
    readTime: "4 min read",
    author: "Nicky",
    heroImage: "/assets/work/courtyard-garden-mulch.jpg",
    heroAlt:
      "Freshly mulched courtyard garden bed with trimmed shrubs beside a paved walkway",
    blocks: [
      {
        type: "paragraph",
        text: "Nicky's Gardening and Support Services is a small, women-owned business based in Armadale. That matters more than it might sound. A gardener works alone around your home — often while you're at work or away. Who that person is, and how they treat your space, is part of the service.",
      },
      { type: "heading", text: "Owner-led, start to finish" },
      {
        type: "paragraph",
        text: "The person who quotes your job is the person in your garden. There is no revolving door of crews. Nicky walks the site, talks through the scope, and does the work herself — which is why the reviews keep mentioning the same things: turning up on time, honest communication and a tidy site at the end.",
      },
      {
        type: "quote",
        text: "I can't recommend Nicky enough. It's so great having a local Byford female gardener. Nicky is trustworthy, caring, very honest, and wonderful with communication.",
        author: "Jess",
        source: "Google review",
      },
      { type: "heading", text: "Women-owned and LGBTQ+ friendly" },
      {
        type: "paragraph",
        text: "The business is proudly women-owned and openly LGBTQ+ friendly. For clients who have had uncomfortable experiences with trades, or who simply want to feel at ease with someone working alone around their home, that can be the deciding factor. Reviews from older clients mention the same warmth: friendly, patient, and happy to work around you.",
      },
      {
        type: "paragraph",
        text: "Nicky works with homeowners, renters, older residents and small businesses across Armadale, Byford, Mount Richon, Thornlie and Huntingdale. Some gardens are weekly or fortnightly; others are a one-off reset. Both are welcome.",
      },
      { type: "heading", text: "Support services: more than the garden" },
      {
        type: "paragraph",
        text: "Alongside gardening, Nicky offers support services for clients who need a little extra help around the home. That includes community support, help with shopping, and individualised support tailored to what each person needs. It might look like a friendly check-in during a garden visit, nipping out for groceries, or ongoing help that makes daily life easier.",
      },
      {
        type: "list",
        items: [
          "Community support and company during visits",
          "Help with shopping and errands",
          "Individualised support built around your routine",
          "Garden care and maintenance in the same visit",
          "A friendly, familiar face rather than a rotating crew",
        ],
      },
      {
        type: "image",
        src: "/assets/nicky-illustration.jpg",
        alt: "Illustration of a smiling female gardener alongside an elderly client with a support services checklist",
        caption:
          "The illustration that inspired our logo — gardening and support, hand in hand.",
      },
      {
        type: "quote",
        text: "Nicky is the epitome of what it means to be a woman about her business… She's incredible and I'm so very proud of how far she's come.",
        author: "Morgan Stevens",
        source: "Google review",
      },
      {
        type: "paragraph",
        text: "Have a garden that needs care, or a parent who could use a hand around the home? Call or text 0497 660 768 for a friendly chat about what would help.",
      },
    ],
  },
];

export function getPost(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
