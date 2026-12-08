import { siteImages } from "./siteImages";

export interface PlanFaq {
  question: string;
  answer: string;
}

export interface Plan {
  slug: string;
  code: string;
  name: string;
  shortName: string;
  headline: number;
  tagline: string;
  summary: string;
  description: string;
  suitableFor: string[];
  included: string[];
  support: string[];
  setup: { title: string; text: string }[];
  faqs: PlanFaq[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
  accent: string;
  tint: string;
  breakdown?: { label: string; amount: number }[];
  breakdownTotal?: number;
  featured?: boolean;
}

export const planDisclaimer =
  "Investment figures are the headline prices printed in the current JSD brochure and are indicative only. Some brochure totals differ from the headline figure. The final cost depends on location, scope, equipment and current prices, and is confirmed only in a written quotation. Business results depend on market conditions; no profit, return on investment or payback period is guaranteed.";

export const plans: Plan[] = [
  {
    slug: "plan-d-paint-starter-business",
    code: "Plan D",
    name: "Paint Starter Business",
    shortName: "Starter Business",
    headline: 99000,
    tagline: "A practical first step into the paint business.",
    summary:
      "A starter package for new entrepreneurs and existing shop owners who want to begin selling own-brand paint with a smaller initial commitment.",
    description:
      "Plan D is positioned as the entry point into the JSD business model. It combines a starter stock of economy paints and filled buckets under your own brand name with marketing support, so a new business can begin selling without setting up manufacturing.",
    suitableFor: [
      "New entrepreneurs entering the paint trade",
      "Existing hardware or general stores adding paint",
      "Painters and contractors exploring an own-brand product",
      "Businesses testing demand before moving to a larger plan",
    ],
    included: [
      "Filled paint buckets under your own brand name",
      "Starter stock across the listed economy products",
      "Interior and exterior primers and paints",
      "Royal matte and glossy finish options",
      "Damp proof / cooling / terrace paint options",
      "Digital marketing support for 1 month (as listed in the brochure)",
    ],
    support: [
      "Product selection guidance for the starter range",
      "Own-brand bucket and label support",
      "Marketing material and digital marketing assistance",
      "A defined support contact for product and order questions",
      "A clear path to upgrade to Plan C, B or A as the business grows",
    ],
    setup: [
      {
        title: "1. Enquiry and fit",
        text: "Share your city, existing business and the products you want to start with. The team confirms whether Plan D suits your requirement.",
      },
      {
        title: "2. Quotation and confirmation",
        text: "JSD confirms the current product list, pack sizes, branding requirements and a written quotation.",
      },
      {
        title: "3. Branding and stock",
        text: "Your own-brand buckets and starter stock are prepared as per the confirmed order.",
      },
      {
        title: "4. Start selling",
        text: "You receive the stock and marketing support listed in the plan, and begin selling to your local customers.",
      },
    ],
    faqs: [
      {
        question: "Is the ₹99,000 figure the final cost?",
        answer:
          "No. ₹99,000 is the headline investment printed in the brochure. Final cost depends on the confirmed product mix, branding and current prices. Ask for a written quotation before making any decision.",
      },
      {
        question: "Do I need a shop to start?",
        answer:
          "Plan D is designed as a starter model, but the right setup depends on your location and how you plan to sell. Discuss your situation with the JSD team so they can confirm suitability.",
      },
      {
        question: "Can I use my own brand name?",
        answer:
          "Yes. The plan is built around filled paint buckets with your own brand name. Branding requirements are confirmed during the quotation stage.",
      },
      {
        question: "Is profit guaranteed?",
        answer:
          "No. JSD does not guarantee profit, return on investment or payback. Results depend on your market, selling effort and operating costs.",
      },
    ],
    image: siteImages.business.planD.src,
    imageAlt: siteImages.business.planD.alt,
    accent: "#7FA98E",
    tint: "#EEF5F0",
    featured: true,
  },
  {
    slug: "plan-c-paint-trading-business",
    code: "Plan C",
    name: "Paint Trading Business",
    shortName: "Trading Business",
    headline: 199000,
    tagline: "Own-brand trading with ready-stock supply.",
    summary:
      "A trading-focused plan for dealers and distributors who want ready-stock paint supply and own-brand products without running a factory.",
    description:
      "Plan C is built around paint trading and distributorship. It is intended for businesses that want to buy ready stock, sell under their own brand and build a local dealer or retail network with JSD's product and marketing support.",
    suitableFor: [
      "Traders and distributors with an existing customer network",
      "Retailers who want a broader own-brand paint range",
      "Businesses that prefer ready-stock supply over manufacturing",
      "Entrepreneurs ready to move beyond a starter model",
    ],
    included: [
      "Own-brand filled paint buckets",
      "Ready-stock supply across the listed paint range",
      "Interior and exterior paints and primers",
      "Royal matte and glossy finishes",
      "Damp proof / cooling / terrace paints",
      "Digital marketing support for 1 month (as listed in the brochure)",
    ],
    support: [
      "Product and pricing guidance for your market",
      "Own-brand packaging and label coordination",
      "Ready-stock supply planning",
      "Marketing and dealer network guidance",
      "A defined support contact for orders and product questions",
    ],
    setup: [
      {
        title: "1. Business discussion",
        text: "The team reviews your market, current business and the product mix you plan to trade.",
      },
      {
        title: "2. Plan and quotation",
        text: "A written quotation confirms stock, branding, quantities and current prices.",
      },
      {
        title: "3. Brand and stock preparation",
        text: "Own-brand buckets and the confirmed stock are prepared for dispatch.",
      },
      {
        title: "4. Market launch",
        text: "You begin supplying customers, with marketing support as listed in the plan.",
      },
    ],
    faqs: [
      {
        question: "Does Plan C include a factory?",
        answer:
          "No. Plan C is a trading and distributorship model based on ready-stock supply. Manufacturing is covered under Plan A.",
      },
      {
        question: "Can I sell to other dealers?",
        answer:
          "The plan is positioned around trading and distribution. Discuss your proposed territory and dealer network with the JSD team so the right arrangement can be confirmed.",
      },
      {
        question: "What is the difference between Plan C and Plan D?",
        answer:
          "Plan D is the smaller starter model. Plan C is a larger trading plan with a broader ready-stock and own-brand range. The right choice depends on your investment capacity and market.",
      },
      {
        question: "Are returns guaranteed?",
        answer:
          "No. JSD does not guarantee profit, ROI or payback. Trading results depend on market conditions and how the business is run.",
      },
    ],
    image: siteImages.business.planC.src,
    imageAlt: siteImages.business.planC.alt,
    accent: "#1673B9",
    tint: "#EAF4FB",
    featured: true,
  },
  {
    slug: "plan-b-own-brand-paint-shop",
    code: "Plan B",
    name: "Own Brand Paint Shop",
    shortName: "Paint Shop",
    headline: 399000,
    tagline: "A branded paint shop with a colour tinting setup.",
    summary:
      "A retail-focused plan for an own-brand paint shop with a colour tinting machine, colourants, colour book and starter stock.",
    description:
      "Plan B is designed for a customer-facing paint shop. It adds a colour tinting paint machine setup, colourants and a colour book to the own-brand stock, allowing the shop to offer a wider colour selection at the counter. The brochure also lists digital marketing and hand-stirring equipment.",
    suitableFor: [
      "Retailers opening a dedicated paint shop",
      "Existing paint retailers upgrading to an own-brand counter",
      "Businesses that want in-store colour tinting",
      "Entrepreneurs looking for a retail presence rather than trading only",
    ],
    included: [
      "Colour tinting paint machine setup with laptop and UPS",
      "Colorants – 15 colours, 3 units each (as listed in the brochure)",
      "Hand stirrer",
      "Colour book",
      "Own-brand filled paint buckets",
      "Starter stock across the listed paint range",
      "Digital marketing support for 1 month (as listed in the brochure)",
    ],
    support: [
      "Tinting machine setup guidance",
      "Colourant and colour book selection",
      "Own-brand packaging and shop branding support",
      "Product training and shop launch guidance",
      "Marketing and dealer network guidance",
    ],
    setup: [
      {
        title: "1. Shop assessment",
        text: "Discuss your location, shop size, power and counter requirements with the JSD team.",
      },
      {
        title: "2. Equipment and stock plan",
        text: "The tinting setup, colourants, colour book and starter stock are confirmed in a written quotation.",
      },
      {
        title: "3. Installation and training",
        text: "The tinting machine setup is installed and your team is guided on the colour mixing process.",
      },
      {
        title: "4. Shop launch",
        text: "Your own-brand shop opens with stock, branding and the marketing support listed in the plan.",
      },
    ],
    faqs: [
      {
        question: "What does the tinting setup include?",
        answer:
          "The brochure lists a colour tinting paint machine setup with laptop and UPS, colorants (15 colours, 3 units each), a hand stirrer and a colour book. Exact equipment is confirmed in the quotation.",
      },
      {
        question: "Do I need a dedicated shop space?",
        answer:
          "Plan B is a retail shop model, so a customer-facing space is expected. Discuss the specific layout and power requirements with the JSD team.",
      },
      {
        question: "How many colours can I offer?",
        answer:
          "The brochure lists 15 colorants. The practical colour range depends on the tinting system, colour book and stock you confirm.",
      },
      {
        question: "Is the ₹3,99,000 figure the final cost?",
        answer:
          "No. It is the brochure headline. Equipment, stock, branding and current prices are confirmed in a written quotation.",
      },
    ],
    image: siteImages.business.planB.src,
    imageAlt: siteImages.business.planB.alt,
    imagePosition: siteImages.business.planB.objectPosition,
    accent: "#F6B943",
    tint: "#FEF7E8",
    featured: true,
  },
  {
    slug: "plan-a-paint-manufacturing-unit",
    code: "Plan A",
    name: "Paint Manufacturing Unit",
    shortName: "Manufacturing Unit",
    headline: 1099000,
    tagline: "Build your own paint manufacturing brand.",
    summary:
      "The complete manufacturing plan for an own-brand paint production unit, with machinery, raw materials, lab instruments, formulations and turnkey support.",
    description:
      "Plan A is the full manufacturing route. The brochure describes complete turnkey support covering machinery, raw materials, printed buckets, lab instruments, product formulations, technical training, quality control and business setup. JSD's own production imagery shows mixing machinery, raw material handling and packing in operation. Final scope, site requirements and approvals must be confirmed directly with the company.",
    suitableFor: [
      "Entrepreneurs ready to set up a production unit",
      "Industrialists adding a paint manufacturing line",
      "Businesses that want full control of their own brand",
      "Existing distributors ready to manufacture",
    ],
    included: [
      "Machinery selection and installation support",
      "Raw material procurement support",
      "Printed paint buckets",
      "Lab instruments",
      "Product formulations and know-how",
      "Technical training and production guidance",
      "Quality control assistance",
      "Packaging and branding support",
      "Digital marketing and business setup support",
    ],
    support: [
      "Complete manufacturing technology",
      "Machinery selection and installation support",
      "Raw material procurement support",
      "Product formulations and know-how",
      "Technical training and production guidance",
      "Quality control assistance",
      "Packaging and branding support",
      "Business development consultation",
      "Marketing and dealer network guidance",
      "End-to-end project implementation",
    ],
    setup: [
      {
        title: "1. Project discussion",
        text: "Review the proposed product range, location, capacity and investment scope with the JSD team.",
      },
      {
        title: "2. Site and equipment plan",
        text: "Machinery, lab instruments, raw materials and site requirements are mapped into a written project quotation.",
      },
      {
        title: "3. Installation and training",
        text: "Machinery is installed, formulations are shared and the production team is trained.",
      },
      {
        title: "4. Production and launch",
        text: "Production begins with quality control assistance, packaging support and go-to-market guidance.",
      },
    ],
    faqs: [
      {
        question: "Why does the headline say ₹10,99,000 when the breakdown totals more?",
        answer:
          "The current brochure shows a headline investment of ₹10,99,000, while its itemised breakdown totals ₹11,59,377. This difference exists in the supplied brochure and is not hidden. The final project cost is confirmed only in a written quotation after scope is agreed.",
      },
      {
        question: "Does the plan include the factory building?",
        answer:
          "The brochure lists machinery, raw materials, printed buckets, lab instruments and setup services. It does not establish that a factory building or statutory approvals are included. Confirm site and approval requirements directly with JSD.",
      },
      {
        question: "How long does setup take?",
        answer:
          "JSD's brochure describes a 30-day setup period. Actual timelines depend on site readiness, utilities, equipment availability and approvals, and should be confirmed in writing.",
      },
      {
        question: "Is the investment returned in 180 days?",
        answer:
          "No payback period is guaranteed. Some brochure material refers to an approximate return period, but JSD does not guarantee profit, ROI or payback. Treat any such figure as illustrative, not a commitment.",
      },
      {
        question: "Can I manufacture my own brand?",
        answer:
          "Yes. Plan A is built around manufacturing and packaging under your own brand, with formulations, technical training and branding support described in the brochure.",
      },
    ],
    image: siteImages.business.planA.src,
    imageAlt: siteImages.business.planA.alt,
    accent: "#7B4E8C",
    tint: "#F3EDF6",
    breakdown: [
      { label: "Machinery services", amount: 452808 },
      { label: "Raw material services", amount: 404092 },
      { label: "Printed paint buckets", amount: 105317 },
      { label: "Lab instruments services", amount: 55690 },
      { label: "Digital marketing & business setup", amount: 141470 },
    ],
    breakdownTotal: 1159377,
    featured: true,
  },
];

export function getPlan(slug: string) {
  return plans.find((plan) => plan.slug === slug);
}
