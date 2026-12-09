import { siteImages } from "./siteImages";

export interface BlogSection {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogFaq {
  question: string;
  answer: string;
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
  /** Visible FAQ. FAQPage markup is generated from these same entries. */
  faqs?: BlogFaq[];
  /** Product slugs (from data/products.ts) linked from the article. */
  productLinks?: string[];
  /** Plan slugs (from data/plans.ts) linked from the article. */
  planLinks?: string[];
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
  {
    slug: "how-to-choose-the-best-interior-paint-for-your-home",
    title: "How to choose the best interior paint for your home",
    excerpt:
      "Start with the room, then the finish, then the range. A practical order for choosing interior paint that suits how each room is used.",
    category: "Paint Guides",
    date: "2026-12-07",
    readingTime: "6 min read",
    image: siteImages.blog.colour.src,
    imageAlt: siteImages.blog.colour.alt,
    featured: true,
    sections: [
      {
        paragraphs: [
      "There is no single best interior paint. The right choice depends on how the room is used, how much wear the walls will take, the light the room gets and the budget for the job. Working through the decisions in the order below keeps the choice simple.",
        ],
      },
      {
        heading: "1. Start with the room",
        paragraphs: [
          "A bedroom, a kitchen and a corridor do not ask the same things of a wall. Think about what happens to the surface day to day before you think about colour.",
        ],
        bullets: [
          "Bedrooms and living rooms: a comfortable, low-sheen finish works well and is easy on the eye.",
          "Kitchens, bathrooms and passages: the walls take splashes and handprints, so choose a finish you can clean.",
          "Ceilings: use a ceiling-specific product with a matte finish, which hides small surface irregularities.",
          "Rooms with little natural light: lighter, warmer shades can make a room feel larger.",
        ],
      },
      {
        heading: "2. Choose the finish",
        paragraphs: [
          "The finish changes how the wall looks and how it reacts to cleaning and light. Matte and low-sheen finishes soften the surface and suit most living spaces. Glossy finishes reflect more light and are chosen when a shine is part of the look.",
          "A glossy surface also shows every flaw in the plaster or the previous coat, so preparation matters more. JSD lists matte and glossy options in both the economy and premium ranges, so you can compare the finish first and the range second.",
        ],
      },
      {
        heading: "3. Check the pack for the features you need",
        paragraphs: [
          "Washability, stain resistance and low odour are features that some products state on their pack. Read the label for the product you are considering. If a feature is not stated, do not assume it is there. Ask the team to confirm it in writing before you buy.",
        ],
      },
      {
        heading: "4. Decide between economy and premium",
        paragraphs: [
          "Economy and premium products are different ranges, and the difference is not only the price. Our guide to economy vs premium emulsion explains how to compare them on the things that matter for your room.",
        ],
      },
      {
        heading: "5. Prepare the surface and test the colour",
        paragraphs: [
          "Interior paint performs best on a clean, dry and sound surface. Fill cracks, sand rough patches and use a primer where the job calls for one. Paint a sample patch on the wall and check it in morning and evening light before you commit to a full room.",
        ],
      },
      {
        heading: "6. Work out the quantity before you buy",
        paragraphs: [
          "Measure the walls and ceilings separately, then check the coverage on the pack label. A quick method is set out in our guide on how much paint a 1,000 sq. ft. house needs.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the most practical finish for a family home?",
        answer:
          "Many households choose a matte or low-sheen finish for living areas and bedrooms, and a finish that is easy to clean for kitchens and passages. Check the pack label for the washability information of the product you are considering.",
      },
      {
        question: "Should ceilings use the same paint as walls?",
        answer:
          "Ceilings are usually painted with a matte ceiling product because it reduces glare and hides surface irregularities. JSD lists a Royal Matte ceiling paint in both the economy and premium ranges.",
      },
      {
        question: "Do I need a primer before interior paint?",
        answer:
          "It depends on the surface. New plaster, patched areas and surfaces with stains or different absorbency usually benefit from a primer. Confirm the right primer for your wall before you start.",
      },
    ],
    productLinks: [
      "economy-interior-paint",
      "premium-interior-paint",
      "economy-royal-matte-finish",
      "premium-royal-matte-finish",
      "premium-interior-primer",
    ],
  },
  {
    slug: "how-to-prevent-terrace-water-leakage",
    title: "How to prevent terrace water leakage",
    excerpt:
      "Most terrace leaks come from cracks, blocked drains and failed joints, not from the paint. A seasonal checklist for keeping water out of the rooms below.",
    category: "Home Care",
    date: "2026-12-08",
    readingTime: "7 min read",
    image: siteImages.categories.dampProof.src,
    imageAlt: siteImages.categories.dampProof.alt,
    sections: [
      {
        paragraphs: [
          "A damp patch on a bedroom ceiling after the monsoon is one of the most common complaints in Indian homes. The water often enters far from the spot where it appears, so the cause is not always obvious. Treat the terrace as a system: the drainage, the surface, the joints and the coating all have to work together.",
        ],
      },
      {
        heading: "Step 1: Inspect the terrace after the rains",
        paragraphs: [
          "Walk the terrace after heavy rain and again before the next season. Look for the signs that usually come before a leak becomes serious.",
        ],
        bullets: [
          "Hairline or wide cracks in the slab, parapet or around the edges.",
          "Peeling, blistering or bubbling of the existing coating.",
          "Pooled water that stays for hours after the rain has stopped.",
          "Damp patches, stains or flaking paint on the ceiling directly below.",
          "Gaps where pipes, drains or railings pass through the surface.",
        ],
      },
      {
        heading: "Step 2: Keep the drainage clear",
        paragraphs: [
          "Water that cannot run off will find another way in. Clear the outlets and rainwater pipes of leaves and debris, and check that the surface slopes towards the outlets. Standing water is the main reason protective coatings fail early.",
        ],
      },
      {
        heading: "Step 3: Repair cracks and joints first",
        paragraphs: [
          "A coating is not a repair. Before any protective coat, fill cracks and seal joints where the terrace meets the parapet, walls and pipes. The repair method depends on the size and cause of the crack, so ask a waterproofing contractor to assess anything more than a surface hairline.",
        ],
      },
      {
        heading: "Step 4: Apply a suitable protective coating",
        paragraphs: [
          "Once the surface is sound and dry, apply the protective product the pack and the technical guidance specify. JSD's range includes damp-proof, cooling and terrace paints, and HydroLock 301, a waterproofing liquid mixed with cement. Follow the pack directions for surface preparation, mixing and coats.",
          "A cooling or terrace paint helps with heat and surface protection, but it is not automatically a waterproofing system. Confirm which product suits your terrace and whether it should be used with a repair or membrane.",
        ],
      },
      {
        heading: "Step 5: Keep a maintenance rhythm",
        paragraphs: [
          "A simple routine prevents most problems. Check the terrace before and after the monsoon, clear the drains each time, and re-coat the surface when the product guidance or your inspection shows wear. Keep a note of the date and product used, so the next painter knows what is on the roof.",
        ],
      },
      {
        heading: "When to call a professional",
        paragraphs: [
          "Call a waterproofing specialist if water enters through a structural crack, if the slab shows signs of corrosion, or if the leak persists after the surface has been coated. Plumbing leaks inside walls also need a plumber before any coating is applied.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can paint alone stop a terrace leak?",
        answer:
          "Not usually. Paint is a surface layer. A lasting result depends on repairing cracks and joints, keeping the drains clear and applying a coating that suits the terrace. Confirm the right system with a specialist for leaks that have already started.",
      },
      {
        question: "When should a terrace be checked?",
        answer:
          "Many households check the terrace before and after the monsoon. Inspect sooner after any heavy rainfall or if you notice new damp patches below.",
      },
      {
        question: "Is a cooling paint the same as waterproofing?",
        answer:
          "No. Cooling paints are chosen mainly to reduce surface heat. Waterproofing depends on the product, the surface and the repairs done beforehand. Check the product's intended use before you rely on it for leak protection.",
      },
    ],
    productLinks: ["hydrolock-301", "damp-proof-eco-1", "uv-ultra-cooling-m7"],
  },
  {
    slug: "how-much-paint-for-a-1000-sq-ft-house",
    title: "How much paint is required for a 1,000 sq. ft. house?",
    excerpt:
      "The answer depends on the wall area, the number of coats and the coverage printed on the pack. Here is the method, with a worked example you can adapt to your own plan.",
    category: "Paint Guides",
    date: "2026-12-08",
    readingTime: "6 min read",
    image: siteImages.ranges.economy.src,
    imageAlt: siteImages.ranges.economy.alt,
    sections: [
      {
        paragraphs: [
          "Quantity estimates are often guesses, which is why many jobs end up needing an extra trip to the shop mid-way. A short calculation based on your own measurements is more reliable. The method below works for any house, and the worked example shows how the numbers fit together.",
        ],
      },
      {
        heading: "Step 1: Measure the walls, not the floor",
        paragraphs: [
          "Paint covers walls and ceilings, not the floor. For each room, multiply the wall perimeter by the wall height. Then subtract the area of doors and windows. Measure ceilings separately, since they have their own surface and product.",
        ],
      },
      {
        heading: "Worked example for a 1,000 sq. ft. layout",
        paragraphs: [
          "The example below is for illustration only. Replace the figures with measurements from your own plan.",
        ],
        bullets: [
          "Assume a roughly square single-floor footprint of 1,000 sq. ft. The outer perimeter is about 4 × √1,000 ≈ 126 ft.",
          "Assume a 10 ft wall height. The gross wall area is about 126 × 10 = 1,260 sq. ft.",
          "Deduct about 200 sq. ft. for doors, windows and ventilators. The paintable wall area is about 1,060 sq. ft.",
          "Interior partition walls add more area in a real layout, so measure each room rather than relying on the outline.",
        ],
      },
      {
        heading: "Step 2: Count the coats",
        paragraphs: [
          "Plan for the primer and the number of finishing coats that the product label recommends. Two finishing coats are a common guideline for emulsion walls, but the label for your product takes priority. Multiply the paintable area by the number of coats.",
        ],
      },
      {
        heading: "Step 3: Divide by the coverage on the label",
        paragraphs: [
          "Every pack states a coverage figure. Litres needed = total area to be covered ÷ coverage per litre. Add about 10% for wastage and for the surface being more absorbent than expected.",
          "For arithmetic only, assume a label coverage of 100 sq. ft. per litre. For 1,060 sq. ft. with two coats, that is 2,120 sq. ft. ÷ 100 = 21.2 litres, or about 23 litres after wastage. Use the coverage printed on your pack, because real figures vary by product and surface.",
        ],
      },
      {
        heading: "Step 4: Add the ceilings and primer separately",
        paragraphs: [
          "Ceiling area is roughly the floor area, so a 1,000 sq. ft. house has about 1,000 sq. ft. of ceiling. Calculate ceiling paint with the same method, using the ceiling product's coverage. Primer is calculated separately, using the primer's own coverage figure.",
        ],
      },
      {
        heading: "Step 5: Buy the full quantity in one batch",
        paragraphs: [
          "Shades can vary slightly between batches. Buy enough for the whole job in one go, and keep a little spare for touch-ups. Ask the team about current pack sizes, which JSD lists as 1L, 4L, 10L and 20L for many products.",
        ],
      },
    ],
    faqs: [
      {
        question: "So how many litres does a 1,000 sq. ft. house need?",
        answer:
          "There is no universal figure. It depends on your wall area, openings, coats and the coverage of the product you choose. Measure your own walls and ceilings, apply the label coverage, and add about 10% for wastage.",
      },
      {
        question: "Does a rough surface need more paint?",
        answer:
          "Usually yes. Rough, new or porous surfaces absorb more paint, so the coverage on the label may be lower in practice. Prime the surface where the product guidance recommends it, and allow for extra paint.",
      },
      {
        question: "Can JSD confirm the coverage for my product?",
        answer:
          "Coverage figures on this website are not published because they are not verified for every pack. Refer to the pack label or ask the JSD team for the current technical information before you buy.",
      },
    ],
    productLinks: ["economy-interior-paint", "premium-interior-paint", "economy-interior-primer", "premium-royal-matte-finish"],
  },
  {
    slug: "how-to-start-a-paint-dealership-in-tamil-nadu",
    title: "How to start a paint dealership in Tamil Nadu",
    excerpt:
      "Choosing a model, reading your local market, planning storage and paperwork, and comparing the JSD business routes before you commit.",
    category: "Business",
    date: "2026-12-09",
    readingTime: "7 min read",
    image: siteImages.business.planC.src,
    imageAlt: siteImages.business.planC.alt,
    featured: true,
    sections: [
      {
        paragraphs: [
          "A paint dealership can mean several things: a retail counter selling to homeowners, a trade supplier serving painters and contractors, or a distributor supplying a wider network of shops. Decide which model you want before you look at products or premises, because each one needs a different stock level, space and set of customers.",
        ],
      },
      {
        heading: "Step 1: Choose your model",
        paragraphs: [
          "Retail dealers rely on walk-in customers and advice at the counter. Trade dealers sell to painters and contractors on account, which brings credit risk and repeat orders. Distributors buy in bulk and need territory, transport and a sales team.",
        ],
      },
      {
        heading: "Step 2: Study the local market",
        paragraphs: [
          "Look at where paint is bought in your area, who the active painters and contractors are, and which product types they ask for. Note the competitors, their ranges and their prices. The simplest research is a week of visiting shops and talking to painters.",
        ],
      },
      {
        heading: "Step 3: Plan space, storage and handling",
        paragraphs: [
          "Paint is a stored hazard as well as a product. Keep stock in a cool, ventilated place away from heat and sources of ignition, keep containers closed, and store products as their labels and safety data sheets direct. A clean, well-lit display also helps customers choose.",
        ],
      },
      {
        heading: "Step 4: Check registrations and permissions",
        paragraphs: [
          "Requirements for a trading business depend on your structure, turnover and location. Check the current position with your local municipal office and a qualified accountant or tax adviser before you open. This article does not set out legal or tax requirements, which change over time.",
        ],
      },
      {
        heading: "Step 5: Compare the JSD business routes",
        paragraphs: [
          "JSD's brochures list four routes, with headline investments that are indicative only: Plan D Paint Starter Business at ₹99,000, Plan C Paint Trading Business at ₹1,99,000, and Plan B Own Brand Paint Shop at ₹3,99,000. Plan A, the manufacturing unit, is covered separately.",
          "Ask for a written quotation that lists what is included, what is excluded, the stock, branding and the support terms. No profit, return or payback is guaranteed.",
        ],
      },
      {
        heading: "Step 6: Set credit and supply terms in writing",
        paragraphs: [
          "If you sell on credit to contractors, agree the limit, the payment period and the follow-up process in writing before the first order. Credit is one of the most common reasons a small dealership runs short of cash.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need a special licence to sell paint in Tamil Nadu?",
        answer:
          "Requirements depend on your business structure, turnover, location and premises. Check with your local municipal office and a qualified adviser. This article is general information, not legal advice.",
      },
      {
        question: "Can I sell JSD products under my own brand?",
        answer:
          "Own-brand options are described in JSD's Plan C and Plan D brochures. Branding requirements and terms are confirmed in the written quotation.",
      },
      {
        question: "How much do I need to invest?",
        answer:
          "The brochure headline for the Plan D starter route is ₹99,000 and for Plan C is ₹1,99,000. These are indicative figures. The final cost depends on scope, stock and location, and is confirmed in a written quotation.",
      },
    ],
    planLinks: ["plan-d-paint-starter-business", "plan-c-paint-trading-business", "plan-b-own-brand-paint-shop"],
    productLinks: ["economy-interior-paint", "premium-interior-paint", "damp-proof-eco-1"],
  },
  {
    slug: "paint-manufacturing-business-investment-and-requirements",
    title: "Paint manufacturing business: investment and requirements",
    excerpt:
      "What a paint manufacturing unit involves beyond the machinery, how to read a brochure investment figure, and the questions to settle before you commit.",
    category: "Business",
    date: "2026-12-09",
    readingTime: "8 min read",
    image: siteImages.manufacturing.machinery.src,
    imageAlt: siteImages.manufacturing.machinery.alt,
    sections: [
      {
        paragraphs: [
          "Making paint is a different business from selling it. A manufacturing unit needs a suitable site, reliable power and water, equipment, raw materials, quality checks, packaging and people trained to run them. The investment figure is only the start of the conversation, so it helps to understand what sits behind it.",
        ],
      },
      {
        heading: "What the JSD Plan A brochure lists",
        paragraphs: [
          "The brochure describes a turnkey manufacturing route with machinery services, raw material services, printed paint buckets, lab instrument services, digital marketing and business setup, together with formulations, technical training and quality-control assistance.",
          "The headline investment is ₹10,99,000. The itemised breakdown in the same brochure totals ₹11,59,377. Both figures are shown on the Plan A page as printed. The final project cost is set only in a written quotation after scope is agreed.",
        ],
        bullets: [
          "Machinery services: ₹4,52,808 (brochure breakdown)",
          "Raw material services: ₹4,04,092 (brochure breakdown)",
          "Printed paint buckets: ₹1,05,317 (brochure breakdown)",
          "Lab instrument services: ₹55,690 (brochure breakdown)",
          "Digital marketing and business setup: ₹1,41,470 (brochure breakdown)",
        ],
      },
      {
        heading: "Requirements to plan for",
        paragraphs: [
          "Whatever the supplier, these areas need a decision and a document behind them.",
        ],
        bullets: [
          "Site and layout: floor area, access for raw materials and dispatch, and ventilation.",
          "Utilities: the power load of the equipment, and water for mixing and cleaning.",
          "Approvals: confirm the requirements of the local authority, pollution control and fire safety for your site.",
          "Raw materials: supplier terms, storage conditions and incoming checks.",
          "Quality control: test methods, records and retained samples for each batch.",
          "Safety: handling procedures, protective equipment and the safety data sheets for each material.",
          "People: operators trained on the equipment and on the formulations.",
          "Market: who will buy, at what volume, and through which channel.",
        ],
      },
      {
        heading: "What to ask before you commit",
        paragraphs: [
          "Get the answers in writing. A clear scope prevents surprises once the work has started.",
        ],
        bullets: [
          "Which machinery models and capacities are included?",
          "Is a factory building included, or does the site have to be prepared separately?",
          "Which statutory approvals are needed, and who arranges them?",
          "What is excluded: site works, freight, GST, utilities and stock?",
          "How long does setup take, and what depends on the site?",
          "What training and quality-control support is provided after handover?",
        ],
      },
      {
        heading: "No guaranteed payback",
        paragraphs: [
          "Some brochure material refers to an approximate return period. JSD does not guarantee profit, return on investment or payback. Results depend on the market, the product mix, operating costs and how the business is run. Treat any such figure as illustrative, not a promise.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is ₹10,99,000 the full cost of a paint manufacturing unit?",
        answer:
          "No. It is the headline investment in the brochure. The itemised breakdown totals ₹11,59,377, and the final scope and cost are confirmed only in a written quotation.",
      },
      {
        question: "Does the plan include the factory building?",
        answer:
          "The brochure lists machinery, raw materials, printed buckets, lab instruments and setup services. It does not establish that a building or statutory approvals are included, so confirm this in writing.",
      },
      {
        question: "How long does setup take?",
        answer:
          "The brochure describes a 30-day setup period. Real timelines depend on site readiness, utilities, equipment availability and approvals, and should be agreed in writing.",
      },
    ],
    planLinks: ["plan-a-paint-manufacturing-unit"],
  },
  {
    slug: "economy-vs-premium-emulsion-paint",
    title: "Economy vs premium emulsion paint: which should you choose?",
    excerpt:
      "Economy and premium are different ranges, not a simple good and bad. How to compare them fairly on finish, claims, coverage and the job in front of you.",
    category: "Paint Guides",
    date: "2026-12-09",
    readingTime: "6 min read",
    image: siteImages.ranges.premium.src,
    imageAlt: siteImages.ranges.premium.alt,
    sections: [
      {
        paragraphs: [
          "Emulsion is the water-based paint most homes use on interior and exterior walls. JSD sells emulsions in an economy range and a premium range. The right choice is about the job, the finish you want and what the pack states, rather than a blanket rule that premium is always better.",
        ],
      },
      {
        heading: "What actually differs",
        paragraphs: [
          "Between the two ranges, JSD's catalogue shows differences in the product line, in the finishes available and in the features stated on the pack. For example, the premium range includes Royal Matte and Royal Glossy finishes, while the economy range includes a Royal Glossy option too. Compare the specific products side by side rather than the range names.",
        ],
      },
      {
        heading: "When economy makes sense",
        paragraphs: [
          "An economy product suits a rental, a low-traffic room, a budget-driven project or a first coat that will be followed by a finishing product. It is also a sensible choice where the visual finish matters less than getting the surface covered well.",
        ],
      },
      {
        heading: "When premium makes sense",
        paragraphs: [
          "A premium product is worth considering for a main living room, a feature wall or a finish you want to look and feel different. If you need a feature such as washability, read the pack to confirm that the product states it.",
        ],
      },
      {
        heading: "Compare cost per job, not cost per litre",
        paragraphs: [
          "A cheaper litre can cost more to finish a wall if it needs more coats or more coverage. Work out the litres for the area, the coats and the label coverage, then compare the total cost for the job. Our article on how much paint a 1,000 sq. ft. house needs shows the method.",
        ],
      },
      {
        heading: "Test on the wall",
        paragraphs: [
          "Paint a sample patch of each product on the same surface, and look at it in daylight and under the lights you use at night. This is the fastest way to decide between two finishes that look similar in a tin.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is premium paint always better?",
        answer:
          "Not necessarily. Premium products are a different range with different finish options and stated features. Choose on the finish you need, the features stated on the pack and the total cost for your job.",
      },
      {
        question: "Can I mix economy and premium paint?",
        answer:
          "Avoid mixing products from different ranges on the same wall unless the manufacturer specifies that it is compatible. Use the same product for all coats of one wall and check the label for the correct system.",
      },
      {
        question: "Which range should I use outside?",
        answer:
          "Choose an exterior product for outside walls and check its intended use and the surface's exposure. Ask the JSD team to recommend a product for your wall.",
      },
    ],
    productLinks: [
      "economy-interior-paint",
      "premium-interior-paint",
      "economy-royal-matte-finish",
      "premium-royal-matte-finish",
      "economy-exterior-paint",
      "premium-exterior-paint",
    ],
  },
];

export function getPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
