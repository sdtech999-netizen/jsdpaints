import { formatINR, whatsappLink } from "@/lib/utils";
import { onlineStoreUrl } from "./config";
import {
  CALC_SURFACES,
  CHOOSE_SURFACES,
  SURFACE_ENGLISH,
  SURFACE_LABEL_KEYS,
  chatCategories,
  chatPlans,
  getChatCategory,
  getChatProduct,
  lowestPackPrice,
  packSizesForCategory,
  productsForSurface,
  productsInCategory,
  searchCatalogue,
  surfaceCategory,
  type ChatProduct,
  type SurfaceKey,
} from "./data";
import { categoryLabel, t, type Locale, type MessageKey } from "./i18n";

export interface AssistantSettings {
  phones: { label: string; display: string; tel: string; whatsapp?: boolean }[];
  whatsapp: { number: string; display: string };
}

export interface LinkSpec {
  labelKey: MessageKey;
  params?: Record<string, string | number>;
  href: string;
  external?: boolean;
}

export type BotContent =
  | { kind: "text"; key: MessageKey; params?: Record<string, string | number> }
  | { kind: "aiText"; text: string }
  | { kind: "product"; slug: string }
  | { kind: "productList"; slugs: string[]; categorySlug?: string }
  | { kind: "links"; links: LinkSpec[] }
  | { kind: "support" };

export interface QuickReply {
  label: string;
  action?: string;
  href?: string;
}

export type FlowState =
  | { name: "menu" }
  | { name: "categories" }
  | { name: "category"; slug: string }
  | { name: "product"; slug: string }
  | { name: "choose" }
  | { name: "choose-range"; surface: SurfaceKey }
  | { name: "recommend"; slugs: string[]; categorySlug?: string }
  | { name: "calc-surface" }
  | { name: "calc-area"; surface: SurfaceKey }
  | { name: "calc-coats"; surface: SurfaceKey; area: number }
  | { name: "calc-coverage"; surface: SurfaceKey; area: number; coats: number }
  | {
      name: "calc-result";
      surface: SurfaceKey;
      area: number;
      coats: number;
      coverage: number;
      base: number;
      total: number;
    }
  | { name: "dealer" }
  | { name: "brochures" }
  | { name: "store" }
  | { name: "support" };

export interface EngineResult {
  messages: BotContent[];
  state: FlowState;
  locale?: Locale;
}

const text = (
  key: MessageKey,
  params?: Record<string, string | number>,
): BotContent => ({ kind: "text", key, params });

const HOME: FlowState = { name: "menu" };

function fallbackResult(state: FlowState = HOME): EngineResult {
  return { messages: [text("fallback")], state };
}

function categoryNameOf(slug: string, locale: Locale): string {
  const category = getChatCategory(slug);
  return category ? categoryLabel(slug, locale, category.name) : slug;
}

function roundOne(value: number): number {
  return Math.round(value * 10) / 10;
}

function formatCount(value: number): string {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 1 }).format(value);
}

function parseNumber(raw: string): number | null {
  const cleaned = raw.replace(/,/g, "");
  const match = cleaned.match(/-?\d+(?:\.\d+)?/);
  if (!match) return null;
  const value = Number(match[0]);
  return Number.isFinite(value) ? value : null;
}

function isDontKnow(raw: string): boolean {
  return /don'?t know|do not know|not sure|no idea|தெரியாது|தெரியவில்லை/i.test(raw);
}

const genericWhatsAppMessage =
  "Hello JSD Paints, I would like to speak with the team about your products.";
const dealerWhatsAppMessage =
  "Hello JSD Paints, I would like to discuss a dealer / distributor enquiry. Please share dealer terms, territory and product availability.";
const brochureWhatsAppMessage =
  "Hello JSD Paints, please share a copy of the product brochure / price list and business plan details.";
const recommendationWhatsAppMessage =
  "Hello JSD Paints, I am looking for a paint recommendation. Please guide me on the right product and pack.";

function calcHelpMessage(surface: SurfaceKey, area: number, coats: number): string {
  return `Hello JSD Paints, I need help estimating paint quantity. Surface: ${SURFACE_ENGLISH[surface]}; Area: ${area} sq ft; Coats: ${coats}. Please confirm the right product and quantity.`;
}

function calcResultMessage(state: Extract<FlowState, { name: "calc-result" }>): string {
  return [
    "Hello JSD Paints, I estimated my paint requirement using the coverage on my pack label.",
    `Surface: ${SURFACE_ENGLISH[state.surface]}`,
    `Area: ${state.area} sq ft`,
    `Coats: ${state.coats}`,
    `Label coverage: ${state.coverage} sq ft/L`,
    `Estimated requirement: ${state.total} L (including ~10% wastage allowance)`,
    "Please confirm the right product and pack sizes.",
  ].join("\n");
}

export function getQuickReplies(
  state: FlowState,
  locale: Locale,
  settings: AssistantSettings,
): QuickReply[] {
  const action = (key: MessageKey, act: string, params?: Record<string, string | number>): QuickReply => ({
    label: t(locale, key, params),
    action: act,
  });
  const link = (key: MessageKey, href: string, params?: Record<string, string | number>): QuickReply => ({
    label: t(locale, key, params),
    href,
  });
  const whatsapp = (message: string) => whatsappLink(settings.whatsapp.number, message);

  switch (state.name) {
    case "menu":
      return [
        action("qrExplore", "menu:products"),
        action("qrChoose", "menu:choose"),
        action("qrCalc", "menu:calc"),
        action("qrDealer", "menu:dealer"),
        action("qrBrochures", "menu:brochures"),
        action("qrStore", "menu:store"),
        action("qrSupport", "menu:support"),
      ];
    case "categories":
      return [
        ...chatCategories.map((category) => ({
          label: categoryLabel(category.slug, locale, category.name),
          action: `cat:${category.slug}`,
        })),
        action("qrMainMenu", "menu:home"),
      ];
    case "category":
      return [
        action("qrBackToCategories", "menu:products"),
        action("qrMainMenu", "menu:home"),
      ];
    case "product": {
      const product = getChatProduct(state.slug);
      const replies: QuickReply[] = [];
      if (product) {
        const category = getChatCategory(product.category);
        if (category) {
          replies.push(
            action("qrMoreInCategory", `cat:${category.slug}`, {
              category: categoryLabel(category.slug, locale, category.name),
            }),
          );
        }
      }
      replies.push(action("qrBackToCategories", "menu:products"));
      replies.push(action("qrMainMenu", "menu:home"));
      return replies;
    }
    case "choose":
      return [
        ...CHOOSE_SURFACES.map((surface) => ({
          label: t(locale, SURFACE_LABEL_KEYS[surface]),
          action: `choose:surface:${surface}`,
        })),
        action("qrMainMenu", "menu:home"),
      ];
    case "choose-range":
      return [
        action("chooseRangeEconomy", `choose:range:${state.surface}:economy`),
        action("chooseRangePremium", `choose:range:${state.surface}:premium`),
        action("chooseRangeBoth", `choose:range:${state.surface}:both`),
        action("qrChangeSurface", "menu:choose"),
        action("qrMainMenu", "menu:home"),
      ];
    case "recommend": {
      const replies: QuickReply[] = [];
      if (state.categorySlug) {
        replies.push(
          action("qrViewCategory", `cat:${state.categorySlug}`, {
            category: categoryNameOf(state.categorySlug, locale),
          }),
        );
      }
      replies.push(link("qrAskWhatsApp", whatsapp(recommendationWhatsAppMessage)));
      replies.push(action("qrCalc", "menu:calc"));
      replies.push(action("qrMainMenu", "menu:home"));
      return replies;
    }
    case "calc-surface":
      return [
        ...CALC_SURFACES.map((surface) => ({
          label: t(locale, SURFACE_LABEL_KEYS[surface]),
          action: `calc:surface:${surface}`,
        })),
        action("qrMainMenu", "menu:home"),
      ];
    case "calc-area":
      return [
        action("qrArea300", "calc:area:300"),
        action("qrArea600", "calc:area:600"),
        action("qrArea1000", "calc:area:1000"),
        action("qrHelpArea", "calc:help-area"),
        action("qrMainMenu", "menu:home"),
      ];
    case "calc-coats":
      return [
        action("qrCoat1", "calc:coats:1"),
        action("qrCoat2", "calc:coats:2"),
        action("qrCoat3", "calc:coats:3"),
        action("qrChangeArea", `calc:surface:${state.surface}`),
        action("qrMainMenu", "menu:home"),
      ];
    case "calc-coverage":
      return [
        link(
          "qrAskWhatsApp",
          whatsapp(calcHelpMessage(state.surface, state.area, state.coats)),
        ),
        action("qrNoCoverage", "calc:nocoverage"),
        action("qrChangeArea", `calc:surface:${state.surface}`),
        action("qrMainMenu", "menu:home"),
      ];
    case "calc-result":
      return [
        action("qrViewCategory", `cat:${surfaceCategory(state.surface)}`, {
          category: categoryNameOf(surfaceCategory(state.surface), locale),
        }),
        link("qrAskWhatsApp", whatsapp(calcResultMessage(state))),
        action("qrCalculateAgain", "menu:calc"),
        action("qrMainMenu", "menu:home"),
      ];
    case "dealer":
      return [
        link("qrWhatsAppDealer", whatsapp(dealerWhatsAppMessage)),
        link("qrContactPage", "/contact"),
        action("qrMainMenu", "menu:home"),
      ];
    case "brochures":
      return [
        link("qrRequestBrochure", whatsapp(brochureWhatsAppMessage)),
        action("qrExplore", "menu:products"),
        action("qrMainMenu", "menu:home"),
      ];
    case "store":
      if (onlineStoreUrl) {
        return [
          {
            label: t(locale, "linkOnlineStore"),
            href: onlineStoreUrl,
          },
          action("qrBrowseProducts", "menu:products"),
          action("qrMainMenu", "menu:home"),
        ];
      }
      return [
        action("qrBrowseProducts", "menu:products"),
        link("qrAskWhatsApp", whatsapp(genericWhatsAppMessage)),
        link("qrContactPage", "/contact"),
        action("qrMainMenu", "menu:home"),
      ];
    case "support":
      return [action("qrDealerEnquiry", "menu:dealer"), action("qrMainMenu", "menu:home")];
  }
}

function brochureLinks(): LinkSpec[] {
  return [
    { labelKey: "linkProductCatalogue", href: "/products" },
    { labelKey: "linkBusinessPlans", href: "/business-opportunities" },
    ...chatPlans.map((plan) => ({
      labelKey: "planBrochureLink" as const,
      params: { code: plan.code, name: plan.name },
      href: `/business-opportunities/${plan.slug}`,
    })),
  ];
}

function dealerLinks(): LinkSpec[] {
  const planC = chatPlans.find((plan) => plan.slug === "plan-c-paint-trading-business");
  const links: LinkSpec[] = [
    { labelKey: "linkDealerForm", href: "/business-opportunities#dealers" },
    {
      labelKey: "linkDealerGuide",
      href: "/blog/how-to-start-a-paint-dealership-in-tamil-nadu",
    },
    { labelKey: "linkBusinessPlans", href: "/business-opportunities" },
  ];
  if (planC) {
    links.splice(1, 0, {
      labelKey: "planBrochureLink",
      params: { code: planC.code, name: planC.name },
      href: `/business-opportunities/${planC.slug}`,
    });
  }
  return links;
}

function recommendState(slugs: string[], categorySlug?: string): FlowState {
  return { name: "recommend", slugs, categorySlug };
}

export function respondToAction(action: string, state: FlowState, locale: Locale): EngineResult {
  if (action === "menu:home") {
    return { messages: [text("homePrompt")], state: { name: "menu" } };
  }
  if (action === "menu:products") {
    return { messages: [text("productsIntro")], state: { name: "categories" } };
  }
  if (action === "menu:choose") {
    return { messages: [text("chooseIntro")], state: { name: "choose" } };
  }
  if (action === "menu:calc") {
    return { messages: [text("calcIntro")], state: { name: "calc-surface" } };
  }
  if (action === "menu:dealer") {
    return {
      messages: [text("dealerIntro"), { kind: "links", links: dealerLinks() }],
      state: { name: "dealer" },
    };
  }
  if (action === "menu:brochures") {
    return {
      messages: [text("brochuresIntro"), { kind: "links", links: brochureLinks() }],
      state: { name: "brochures" },
    };
  }
  if (action === "menu:store") {
    if (onlineStoreUrl) {
      return {
        messages: [
          text("storeIntro"),
          {
            kind: "links",
            links: [
              {
                labelKey: "linkOnlineStore",
                href: onlineStoreUrl,
                external: true,
              },
              { labelKey: "linkProductCatalogue", href: "/products" },
            ],
          },
        ],
        state: { name: "store" },
      };
    }
    return { messages: [text("storeUnavailable")], state: { name: "store" } };
  }
  if (action === "menu:support") {
    return {
      messages: [text("supportIntro"), { kind: "support" }],
      state: { name: "support" },
    };
  }

  if (action.startsWith("cat:")) {
    const slug = action.slice(4);
    const category = getChatCategory(slug);
    if (!category) return fallbackResult();
    const slugs = productsInCategory(slug).map((product) => product.slug);
    return {
      messages: [
        text("categoryIntro", { category: categoryLabel(slug, locale, category.name) }),
        { kind: "productList", slugs, categorySlug: slug },
      ],
      state: { name: "category", slug },
    };
  }

  if (action.startsWith("product:")) {
    const slug = action.slice(8);
    if (!getChatProduct(slug)) return fallbackResult();
    return {
      messages: [{ kind: "product", slug }],
      state: { name: "product", slug },
    };
  }

  if (action.startsWith("choose:surface:")) {
    const surface = action.slice("choose:surface:".length) as SurfaceKey;
    if (!CHOOSE_SURFACES.includes(surface)) return fallbackResult();
    if (surface === "terrace") {
      const slugs = productsForSurface("terrace").map((product) => product.slug);
      return {
        messages: [
          text("chooseTerraceIntro"),
          {
            kind: "productList",
            slugs,
            categorySlug: "damp-proof-waterproofing",
          },
        ],
        state: recommendState(slugs, "damp-proof-waterproofing"),
      };
    }
    if (surface === "speciality") {
      const slugs = productsForSurface("speciality").map((product) => product.slug);
      return {
        messages: [
          text("chooseSpecialityIntro"),
          {
            kind: "productList",
            slugs,
            categorySlug: "speciality-coatings",
          },
        ],
        state: recommendState(slugs, "speciality-coatings"),
      };
    }
    return {
      messages: [text("chooseRangeIntro")],
      state: { name: "choose-range", surface },
    };
  }

  if (action.startsWith("choose:range:")) {
    const [, , surfaceRaw, rangeRaw] = action.split(":");
    const surface = surfaceRaw as SurfaceKey;
    const range =
      rangeRaw === "economy" || rangeRaw === "premium" || rangeRaw === "both"
        ? rangeRaw
        : null;
    if (!range || !CHOOSE_SURFACES.includes(surface)) return fallbackResult();
    const categorySlug = surfaceCategory(surface);
    const slugs = productsForSurface(surface, range).map((product) => product.slug);
    if (!slugs.length) {
      return {
        messages: [
          text("chooseRecommendIntro"),
          { kind: "productList", slugs: [], categorySlug },
        ],
        state: recommendState([], categorySlug),
      };
    }
    const messages: BotContent[] = [];
    if (range === "both") messages.push(text("chooseBothNote"));
    messages.push(text("chooseRecommendIntro"));
    messages.push({ kind: "productList", slugs, categorySlug });
    return {
      messages,
      state: recommendState(slugs, categorySlug),
    };
  }

  if (action.startsWith("calc:surface:")) {
    const surface = action.slice("calc:surface:".length) as SurfaceKey;
    if (!CALC_SURFACES.includes(surface)) return fallbackResult();
    return {
      messages: [text("calcAskArea")],
      state: { name: "calc-area", surface },
    };
  }

  if (action.startsWith("calc:area:")) {
    if (state.name !== "calc-area") return fallbackResult();
    const raw = action.slice("calc:area:".length);
    const area = parseNumber(raw);
    if (area === null || area <= 0 || area > 1_000_000) {
      return { messages: [text("calcInvalidArea")], state };
    }
    return {
      messages: [text("calcAskCoats")],
      state: { name: "calc-coats", surface: state.surface, area },
    };
  }

  if (action.startsWith("calc:coats:")) {
    if (state.name !== "calc-coats") return fallbackResult();
    const raw = action.slice("calc:coats:".length);
    const coats = parseNumber(raw);
    if (coats === null || !Number.isInteger(coats) || coats < 1 || coats > 10) {
      return { messages: [text("calcInvalidCoats")], state };
    }
    return {
      messages: [text("calcAskCoverage")],
      state: {
        name: "calc-coverage",
        surface: state.surface,
        area: state.area,
        coats,
      },
    };
  }

  if (action === "calc:help-area") {
    return {
      messages: [
        text("calcHelpArea"),
        {
          kind: "links",
          links: [
            {
              labelKey: "linkPaintGuide",
              href: "/blog/how-much-paint-for-a-1000-sq-ft-house",
            },
          ],
        },
      ],
      state: state.name === "calc-area" ? state : { name: "calc-area", surface: "interior" },
    };
  }

  if (action === "calc:nocoverage") {
    return { messages: [text("calcNoCoverage")], state };
  }

  return fallbackResult();
}

function matchCategoryText(raw: string): string | null {
  const normalized = raw.toLowerCase().replace(/\s+/g, " ").trim();
  for (const category of chatCategories) {
    const labels = [
      category.name.toLowerCase(),
      categoryLabel(category.slug, "ta", category.name).toLowerCase(),
      category.slug.replace(/-/g, " "),
    ];
    if (labels.some((label) => label.length > 3 && normalized.includes(label))) {
      return category.slug;
    }
  }
  return null;
}

function calcResultMessages(
  state: Extract<FlowState, { name: "calc-coverage" }>,
  coverage: number,
  locale: Locale,
): { messages: BotContent[]; state: FlowState } {
  const baseExact = (state.area * state.coats) / coverage;
  const totalExact = baseExact * 1.1;
  const base = roundOne(baseExact);
  const total = roundOne(totalExact);
  const resultState: FlowState = {
    name: "calc-result",
    surface: state.surface,
    area: state.area,
    coats: state.coats,
    coverage,
    base,
    total,
  };
  const messages: BotContent[] = [
    text("calcResult", {
      area: formatCount(state.area),
      coats: state.coats,
      coverage: formatCount(coverage),
      base: formatCount(base),
      total: formatCount(total),
    }),
    text("calcResultNote"),
  ];
  const categorySlug = surfaceCategory(state.surface);
  const packs = packSizesForCategory(categorySlug);
  if (packs.length) {
    messages.push(
      text("calcPacks", {
        category: categoryNameOf(categorySlug, locale),
        packs: packs.join(", "),
      }),
    );
  }
  return { messages, state: resultState };
}

export function respondToText(rawText: string, state: FlowState, locale: Locale): EngineResult {
  const trimmed = rawText.trim();
  if (!trimmed) return { messages: [], state };
  const lower = trimmed.toLowerCase();

  if (
    /^(tamil|தமிழ்)$/i.test(trimmed) ||
    /speak tamil|தமிழில்/i.test(trimmed)
  ) {
    return {
      messages: [text("welcome")],
      state: { name: "menu" },
      locale: "ta",
    };
  }
  if (/^(english|en)$/i.test(lower) || /speak english/i.test(trimmed)) {
    return {
      messages: [text("welcome")],
      state: { name: "menu" },
      locale: "en",
    };
  }

  if (/^(menu|home|start|restart|cancel|main menu|back to menu|முகப்பு|மெனு|முகப்பு மெனு)$/i.test(trimmed)) {
    return { messages: [text("homePrompt")], state: { name: "menu" } };
  }

  if (state.name === "calc-area") {
    if (/help|measure|how to|அளப்பது|அளவீடு|உதவி/i.test(trimmed)) {
      return respondToAction("calc:help-area", state, locale);
    }
    const area = parseNumber(trimmed);
    if (area === null || area <= 0 || area > 1_000_000) {
      return { messages: [text("calcInvalidArea")], state };
    }
    return {
      messages: [text("calcAskCoats")],
      state: { name: "calc-coats", surface: state.surface, area },
    };
  }

  if (state.name === "calc-coats") {
    const coats = parseNumber(trimmed);
    if (coats === null || !Number.isInteger(coats) || coats < 1 || coats > 10) {
      return { messages: [text("calcInvalidCoats")], state };
    }
    return {
      messages: [text("calcAskCoverage")],
      state: {
        name: "calc-coverage",
        surface: state.surface,
        area: state.area,
        coats,
      },
    };
  }

  if (state.name === "calc-coverage") {
    if (isDontKnow(trimmed)) {
      return { messages: [text("calcNoCoverage")], state };
    }
    if (/whatsapp|support|contact|தொடர்பு|வாட்ஸ்அப்|உதவி/i.test(trimmed)) {
      return respondToAction("menu:support", state, locale);
    }
    const coverage = parseNumber(trimmed);
    if (coverage === null || coverage <= 0 || coverage > 10000) {
      return { messages: [text("calcInvalidCoverage")], state };
    }
    return calcResultMessages(state, coverage, locale);
  }

  if (/dealer|distributor|wholesale|டீலர்|விநியோகஸ்தர்/i.test(trimmed)) {
    return respondToAction("menu:dealer", state, locale);
  }
  if (
    /calculat|quantity|litre|liter|how much|coverage|அளவு|கணக்க|லிட்டர்|எவ்வளவு|கவரேஜ்/i.test(
      trimmed,
    )
  ) {
    return respondToAction("menu:calc", state, locale);
  }
  if (/brochure|pdf|catalog(?:ue)?|business plan|price list|ப்ரோஷர்|பட்டியல்|திட்டம்/i.test(trimmed)) {
    return respondToAction("menu:brochures", state, locale);
  }
  if (/online store|shop online|buy online|order online|ஆன்லைன்|ஸ்டோர்|ஆர்டர்/i.test(trimmed)) {
    return respondToAction("menu:store", state, locale);
  }
  if (/whatsapp|contact|call|phone|support|help|தொடர்பு|உதவி|வாட்ஸ்அப்|கால்/i.test(trimmed)) {
    return respondToAction("menu:support", state, locale);
  }
  if (/choose|recommend|suggest|which paint|best paint|எந்த|தேர்வு|பரிந்துரை/i.test(trimmed)) {
    return respondToAction("menu:choose", state, locale);
  }

  const categorySlug = matchCategoryText(trimmed);
  if (categorySlug) {
    return respondToAction(`cat:${categorySlug}`, state, locale);
  }

  const results = searchCatalogue(trimmed);
  if (results.length) {
    if (results.length === 1) {
      const product = results[0] as ChatProduct;
      return {
        messages: [{ kind: "product", slug: product.slug }],
        state: { name: "product", slug: product.slug },
      };
    }
    const slugs = results.slice(0, 5).map((product) => product.slug);
    return {
      messages: [
        text("searchResultsIntro"),
        { kind: "productList", slugs },
      ],
      state: recommendState(slugs),
    };
  }

  if (/product|catalogue|catalog|explore|paint|price|cost|பொருள்|பெயிண்ட்|வண்ணம்|விலை/i.test(trimmed)) {
    return respondToAction("menu:products", state, locale);
  }

  return fallbackResult();
}

export function productListMeta(
  product: ChatProduct,
  locale: Locale,
): { rangeLabel: string; priceLabel: string } {
  const rangeLabel =
    product.range === "premium"
      ? t(locale, "rangePremium")
      : product.range === "economy"
        ? t(locale, "rangeEconomy")
        : t(locale, "rangeEnquire");
  const price = lowestPackPrice(product);
  const priceLabel =
    price === null
      ? t(locale, "productOnRequest")
      : t(locale, "productFrom", { price: formatINR(price) });
  return { rangeLabel, priceLabel };
}
