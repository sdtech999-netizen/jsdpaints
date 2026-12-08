import { siteImages } from "./siteImages";

export interface BlogSection {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  sections: BlogSection[];
  featured?: boolean;
}

export const blogDisclaimer =
  "This article is general information for homeowners, painters and retailers. It is not a technical data sheet. Always follow the product label, the current technical guidance and site conditions before starting work.";

export const blogPosts: BlogPost[] = [
  {
    slug: "interior-vs-exterior-paint",
    title: "Interior vs exterior paint: what is actually different?",
    excerpt:
      "The two products look similar in a bucket, but they are chosen for different conditions. Here is a simple way to tell them apart before you buy.",
    category: "Paint Guides",
    date: "2026-11-18",
    readingTime: "5 min read",
    image: siteImages.blog.interiorExterior.src,
    imageAlt: siteImages.blog.interiorExterior.alt,
    featured: true,
    sections: [
      {
        paragraphs: [
          "Interior and exterior paints are often stocked side by side, so it is easy to assume they are interchangeable. They are not. The surface a paint has to protect, the amount of sunlight and rain it meets, and the way the room is used all influence which product is appropriate.",
          "Before choosing a product, look at where the painted surface sits: inside a dry room, in a bathroom, on a boundary wall, or on a terrace. That location should drive the product choice, not only the colour.",
        ],
      },
      {
        heading: "Interior paints",
        paragraphs: [
          "Interior paints are intended for walls and ceilings inside a building. The main priorities are usually appearance, ease of cleaning and a comfortable finish. Matte, satin and glossy options give different looks and different levels of washability.",
          "In a kitchen, bathroom or corridor, ask about how easily the finish can be cleaned. In a bedroom or living room, the visual finish may be more important. JSD's interior range includes economy options and premium Royal Matte finishes.",
        ],
      },
      {
        heading: "Exterior paints",
        paragraphs: [
          "Exterior paints have to cope with sun, rain, dust and temperature changes. They are selected for outside walls and should not be used inside simply because a colour is available.",
          "JSD's exterior range includes economy and premium options. Your painter or dealer can help match the product to the surface and exposure.",
        ],
      },
      {
        heading: "A simple checklist before buying",
        paragraphs: [
          "Use these questions to narrow the choice. The final product and application method should always be confirmed on the pack or with the manufacturer.",
        ],
        bullets: [
          "Is the surface inside or outside?",
          "Is it a wall, a ceiling, a floor or a terrace?",
          "Is the room dry, wet or prone to damp?",
          "Does the finish need to be washable?",
          "Has the surface been primed and prepared?",
          "What pack size does the area actually require?",
        ],
      },
      {
        heading: "Do not skip surface preparation",
        paragraphs: [
          "A good paint result depends on the surface underneath. Cleaning, repairing cracks and using the correct primer are part of the job, not optional extras. If you are unsure, ask for a site assessment from a painter or the JSD team.",
        ],
      },
    ],
  },
  {
    slug: "how-to-choose-the-right-primer",
    title: "How to choose the right primer for your wall",
    excerpt:
      "Primer is the layer most people want to skip. It is also one of the main reasons a paint job lasts. A short guide to choosing with confidence.",
    category: "Paint Guides",
    date: "2026-11-24",
    readingTime: "4 min read",
    image: siteImages.blog.primer.src,
    imageAlt: siteImages.blog.primer.alt,
    featured: true,
    sections: [
      {
        paragraphs: [
          "Primer creates a prepared base for the finishing coat. It helps the topcoat bond to the surface and can reduce uneven absorption. Skipping it may save a day, but it can cost more later if the finish fails.",
        ],
      },
      {
        heading: "Start with the surface, not the brand",
        paragraphs: [
          "The correct primer depends on whether the wall is new, previously painted, chalky, damp or exposed to the outside. Interior and exterior primers are formulated for different conditions and should be matched to the job.",
        ],
        bullets: [
          "New plaster or cement surfaces: allow proper curing before priming.",
          "Previously painted walls: clean and check adhesion first.",
          "Exterior walls: use an exterior primer suited to the exposure.",
          "Damp or stained areas: address the source of moisture before painting.",
        ],
      },
      {
        heading: "Match the primer to the topcoat",
        paragraphs: [
          "Use a primer intended for the same application as the finishing paint. An interior primer is not automatically suitable for an exterior wall, and an exterior primer is not the default choice for a living room ceiling.",
          "JSD's price list includes interior and exterior primers in both economy and premium ranges, with 1L, 4L, 10L and 20L packs.",
        ],
      },
      {
        heading: "Check the label before you start",
        paragraphs: [
          "Coverage, drying time and application method vary by product. Read the pack label and the current technical guidance. If the information is not available, ask the dealer or manufacturer before starting.",
        ],
      },
    ],
  },
  {
    slug: "paint-colour-combinations-for-indian-homes",
    title: "Paint colour combinations that work in Indian homes",
    excerpt:
      "A few practical colour pairings for living rooms, bedrooms and exteriors, plus how to test a shade before committing to a full wall.",
    category: "Colour Ideas",
    date: "2026-11-29",
    readingTime: "6 min read",
    image: siteImages.blog.colour.src,
    imageAlt: siteImages.blog.colour.alt,
    sections: [
      {
        paragraphs: [
          "Colour is personal, but a few principles make the decision easier. Natural light, room size, the colour of the floor and the furniture already in the room all affect how a shade appears on the wall.",
        ],
      },
      {
        heading: "Living room: calm base, warmer accent",
        paragraphs: [
          "A soft neutral wall gives furniture room to stand out. Add warmth through one accent wall, cushions or artwork rather than painting every surface a strong colour. Sage, warm grey, sand and soft blue are versatile starting points.",
        ],
      },
      {
        heading: "Bedroom: quieter tones",
        paragraphs: [
          "Bedrooms usually benefit from lower-contrast colours. Muted green, gentle beige, pale blue and soft terracotta can feel restful without making the room dark. Keep the ceiling lighter than the walls to retain a sense of height.",
        ],
      },
      {
        heading: "Exterior: consider the street and the sun",
        paragraphs: [
          "Exterior colours look different in direct sunlight. Test a sample on the actual wall and view it at different times of day. A shade that looks soft on a small swatch can appear much stronger across a full facade.",
        ],
      },
      {
        heading: "Test before you commit",
        paragraphs: [
          "Paint a small sample board or patch and live with it for a day or two. Check it in morning light, evening light and artificial light. This is far easier than repainting a full room.",
        ],
      },
    ],
  },
  {
    slug: "dampness-and-waterproofing-awareness",
    title: "Dampness on walls: why waterproofing comes first",
    excerpt:
      "Painting over damp is a temporary fix. Understanding where the moisture comes from is the first step to a lasting result.",
    category: "Home Care",
    date: "2026-12-02",
    readingTime: "5 min read",
    image: siteImages.blog.dampness.src,
    imageAlt: siteImages.blog.dampness.alt,
    sections: [
      {
        paragraphs: [
          "Damp patches, peeling paint and powdery walls are common in Indian homes. They are usually a symptom of moisture, not a paint problem on their own. Until the source is understood, a fresh coat of paint may not last.",
        ],
      },
      {
        heading: "Common sources of moisture",
        paragraphs: [
          "Water can enter through a terrace, a leaking pipe, a bathroom joint, a crack in an external wall or rising damp from the ground. Each source needs a different response.",
        ],
        bullets: [
          "Terrace or roof leaks after rain",
          "Plumbing leaks inside a wall",
          "Failed bathroom or kitchen waterproofing",
          "Cracks in external walls",
          "Poor drainage around the building",
        ],
      },
      {
        heading: "Repair, then protect",
        paragraphs: [
          "The sequence matters: identify and repair the source, allow the surface to dry, prepare it properly, then apply the specified waterproofing or damp proof product. Painting over a wet or contaminated surface can trap the problem.",
          "JSD's range includes damp proof / cooling / terrace paints and HydroLock 301 waterproofing liquid. The correct product and application depend on the surface, so confirm the method before starting.",
        ],
      },
      {
        heading: "When to call a professional",
        paragraphs: [
          "If water is entering from a structural crack, a failed terrace membrane or internal plumbing, a painter alone may not solve it. Involve a waterproofing specialist or plumber first, then plan the coating.",
        ],
      },
    ],
  },
  {
    slug: "starting-a-paint-business-in-india",
    title: "Starting a paint business: four routes to consider",
    excerpt:
      "Starter trading, distribution, a retail shop or full manufacturing. A plain-language comparison of the four JSD business plans.",
    category: "Business",
    date: "2026-12-04",
    readingTime: "7 min read",
    image: siteImages.blog.business.src,
    imageAlt: siteImages.blog.business.alt,
    featured: true,
    sections: [
      {
        paragraphs: [
          "There is no single correct way to enter the paint business. The right route depends on your investment capacity, your existing network, the space you have and whether you want to sell, distribute or manufacture.",
          "JSD Paints offers four plans, each with a different starting point. The headline figures below are taken from the current brochure and are indicative only; final costs are confirmed in a written quotation.",
        ],
      },
      {
        heading: "Plan D — Paint Starter Business",
        paragraphs: [
          "Headline investment: ₹99,000. This is the smallest starting point, built around own-brand filled buckets and a starter stock of economy products. It suits a new entrepreneur or an existing shop testing demand.",
        ],
      },
      {
        heading: "Plan C — Paint Trading Business",
        paragraphs: [
          "Headline investment: ₹1,99,000. This plan is positioned around trading and ready-stock supply, with own-brand products and a broader range. It suits traders and distributors with an existing customer network.",
        ],
      },
      {
        heading: "Plan B — Own Brand Paint Shop",
        paragraphs: [
          "Headline investment: ₹3,99,000. This is a retail shop model with a colour tinting machine setup, colourants, a colour book and starter stock. It suits someone opening or upgrading a customer-facing paint shop.",
        ],
      },
      {
        heading: "Plan A — Paint Manufacturing Unit",
        paragraphs: [
          "Headline investment: ₹10,99,000. This is the full manufacturing route, with machinery, raw materials, lab instruments, formulations, training and project support described in the brochure. It suits an entrepreneur or industrialist ready to set up production.",
          "The brochure's itemised breakdown totals ₹11,59,377, while the headline remains ₹10,99,000. Ask for a written quotation and confirm exactly what is included before committing.",
        ],
      },
      {
        heading: "Questions to ask before choosing",
        paragraphs: [
          "Whatever route you consider, get the commercial details in writing.",
        ],
        bullets: [
          "What exactly is included in the headline investment?",
          "What is excluded, including site work, approvals and freight?",
          "What support is provided after the sale?",
          "What are the current product prices and pack sizes?",
          "What are the payment, dispatch and return terms?",
        ],
      },
      {
        heading: "No guaranteed returns",
        paragraphs: [
          "JSD does not guarantee profit, return on investment or a payback period. Any business result depends on your market, selling effort and operating costs. Treat promotional claims as information to verify, not as a promise.",
        ],
      },
    ],
  },
  {
    slug: "paint-shop-business-tips",
    title: "Seven practical tips for running a paint shop",
    excerpt:
      "From stock planning to colour conversations, small operational habits can make a paint shop easier to run and easier to buy from.",
    category: "Business",
    date: "2026-12-06",
    readingTime: "5 min read",
    image: siteImages.blog.shopTips.src,
    imageAlt: siteImages.blog.shopTips.alt,
    sections: [
      {
        paragraphs: [
          "A paint shop is part retail, part advice counter. Customers often arrive with a problem, not a product name. How the shop handles that conversation has a big effect on repeat business.",
        ],
      },
      {
        heading: "1. Know your best-selling pack sizes",
        paragraphs: [
          "Stock should reflect what customers actually buy. Track which pack sizes move fastest and keep the fast movers available without overstocking slow lines.",
        ],
      },
      {
        heading: "2. Label the shelf clearly",
        paragraphs: [
          "Product names, ranges and pack sizes should be easy to read from the counter. A customer should not have to guess the difference between an economy and premium option.",
        ],
      },
      {
        heading: "3. Ask about the surface",
        paragraphs: [
          "Before recommending a product, ask whether the surface is interior or exterior, new or previously painted, and whether there is damp. The answer often changes the product.",
        ],
      },
      {
        heading: "4. Keep colour tools current",
        paragraphs: [
          "A clean colour book, well-organised samples and a working tinting setup make colour selection easier. Check that the colourants you show are actually in stock.",
        ],
      },
      {
        heading: "5. Explain the prep work",
        paragraphs: [
          "Customers who understand why primer and surface preparation matter are more likely to get a good result, and more likely to return. A short explanation at the counter is good service.",
        ],
      },
      {
        heading: "6. Record enquiries",
        paragraphs: [
          "Write down customer requirements, follow up on quotations and note which products are requested but not stocked. This simple habit reveals demand.",
        ],
      },
      {
        heading: "7. Keep the counter tidy",
        paragraphs: [
          "A clean, well-lit shop with visible product information feels more trustworthy. It also makes it easier for staff to find the right product quickly.",
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
