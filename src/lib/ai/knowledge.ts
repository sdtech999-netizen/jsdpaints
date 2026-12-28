/**
 * Verified JSD knowledge built from the existing website data files.
 * This is not a separate product catalogue: products, specs, plans and FAQs
 * are read directly from the existing verified data modules.
 */
import { homeFaqs } from "@/data/faqs";
import { plans, planDisclaimer } from "@/data/plans";
import { productCategories, products, productSpecs, rangeLabels } from "@/data/products";
import { site, fullAddress } from "@/data/site";

function formatPacks(product: (typeof products)[number]): string {
  return product.packs
    .map((pack) => {
      const price = pack.price === null ? "price on request" : `₹${pack.price}`;
      return `${pack.size} ${price}`;
    })
    .join(", ");
}

export function buildWebsiteKnowledge(): string {
  const lines: string[] = [];
  lines.push("JSD PAINTS — VERIFIED WEBSITE INFORMATION");
  lines.push(
    [
      `Brand: ${site.name} (${site.legalName})`,
      `Tagline: ${site.tagline}`,
      `Established: ${site.established}; Incorporated: ${site.incorporated}`,
      `GST: ${site.gst}; CIN: ${site.cin}`,
      `Address: ${fullAddress}`,
      `Phones: ${site.phones.map((phone) => `${phone.display} (${phone.label})`).join(", ")}`,
      `WhatsApp: ${site.whatsapp.display}`,
      ...(site.email ? [`Email: ${site.email}`] : []),
      `Price list date: ${site.priceListDate}`,
      `Warranty: ${site.productWarranty}. Confirm product-wise coverage and conditions with the JSD team.`,
      `Website: ${site.url}`,
    ].join("\n"),
  );

  lines.push("\nWebsite pages:");
  lines.push(
    [
      "Products catalogue: /products",
      "Business opportunities and plans: /business-opportunities",
      "Dealer / distributor enquiry form: /business-opportunities#dealers",
      "Contact: /contact",
      "Gallery: /gallery",
      "Paint guides & blog: /blog",
      "Quantity guide: /blog/how-much-paint-for-a-1000-sq-ft-house",
      "Dealer guide: /blog/how-to-start-a-paint-dealership-in-tamil-nadu",
    ].join("\n"),
  );

  lines.push("\nProduct categories:");
  lines.push(
    productCategories
      .map((category) => `- ${category.name}: ${category.description}`)
      .join("\n"),
  );

  lines.push("\nWebsite product catalogue (prices are indicative; confirm current price and availability):");
  for (const product of products) {
    const specs = productSpecs(product);
    lines.push(
      [
        `- ${product.name}`,
        `URL: /products/${product.slug}`,
        `Category: ${product.category}; Range: ${rangeLabels[product.range]}; Type: ${product.type}`,
        `Packs: ${formatPacks(product)}`,
        `Summary: ${product.summary}`,
        `Application: ${product.application}`,
        `Suitability: ${specs.suitability}; Finishes: ${specs.finishes}; Coverage: ${specs.coverage}; Drying time: ${specs.dryingTime}`,
        `Technical data: ${specs.technicalData}`,
        `Benefits: ${product.benefits.join("; ")}`,
      ].join(" | "),
    );
  }

  lines.push("\nBusiness plans (brochure headline figures are indicative only; written quotation required):");
  for (const plan of plans) {
    lines.push(
      [
        `- ${plan.code} — ${plan.name}`,
        `URL: /business-opportunities/${plan.slug}`,
        `Headline: ₹${plan.headline}`,
        `Summary: ${plan.summary}`,
        `Suitable for: ${plan.suitableFor.join("; ")}`,
        `Support: ${plan.support.join("; ")}`,
      ].join(" | "),
    );
  }
  lines.push(`Plan disclaimer: ${planDisclaimer}`);

  lines.push("\nWebsite FAQs:");
  lines.push(homeFaqs.map((faq) => `Q: ${faq.question}\nA: ${faq.answer}`).join("\n"));

  lines.push("\nLegal pages: Privacy Policy /privacy | Terms of Service /terms | User Data Deletion /data-deletion");
  lines.push(
    "Important limits: The website does not publish product-wise coverage or drying times; refer to the pack label or request the current Technical Data Sheet from JSD. Do not invent specs, coverage, prices, delivery commitments or company details.",
  );

  return lines.join("\n");
}

let cachedWebsiteKnowledge: string | null = null;

export function getWebsiteKnowledge(): string {
  if (!cachedWebsiteKnowledge) cachedWebsiteKnowledge = buildWebsiteKnowledge();
  return cachedWebsiteKnowledge;
}
