import { site } from "./site";

export interface FaqEntry {
  question: string;
  answer: string;
}

/**
 * Homepage FAQ. Every answer restates a fact already published on the site
 * (price list date, warranty wording, plan headlines, disclaimers). Nothing here
 * promises returns, coverage or delivery terms that are not confirmed.
 */
export const homeFaqs: FaqEntry[] = [
  {
    question: "Are the prices on this website final?",
    answer: `No. Product prices are based on the JSD price list dated ${site.priceListDate} and are indicative. GST, freight, minimum order conditions and current availability are confirmed when you request a quotation.`,
  },
  {
    question: "What warranty do JSD products carry?",
    answer:
      "The current JSD price list states a 5-year company warranty. Confirm product-wise coverage and conditions with the JSD team before you buy.",
  },
  {
    question: "Can I enquire as a homeowner, painter or business?",
    answer:
      "Yes. Enquiries are welcome from homeowners, painters, shops and businesses. Tell us your requirement and the team will confirm quantities, pack sizes and delivery options.",
  },
  {
    question: "How do I choose between economy and premium paint?",
    answer:
      "Economy products suit value-focused projects. Premium products give customers a different finish and product range. Our guide to economy and premium emulsion explains the trade-offs in more detail.",
  },
  {
    question: "Do you publish coverage and drying times?",
    answer:
      "Coverage and drying time depend on the product, pack and surface. Check the pack label or request the current Technical Data Sheet before you start work.",
  },
  {
    question: "What is the investment for a JSD paint business?",
    answer:
      "The brochure headline investments start at ₹99,000 for the Starter Business plan. These are indicative. The final cost is confirmed in a written quotation, and no profit, return or payback is guaranteed.",
  },
  {
    question: "Where is JSD Paints located?",
    answer: `${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.state} ${site.address.pincode}. ${site.address.landmark}. Call ${site.phones[0].display} before visiting.`,
  },
];
