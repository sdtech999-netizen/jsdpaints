/**
 * Server-side local guard + deterministic helpers.
 *
 * Handles greetings, thanks, prompt-injection refusals, off-topic refusals,
 * PII warnings, secure order-tracking redirects and verified FAQ answers
 * locally so they never spend Gemini quota. Topic restriction is enforced here
 * (not only in the model system prompt).
 */
import { site } from "@/data/site";
import { getAiConfig } from "./config";
import { cacheKey, getCachedAnswer, setCachedAnswer } from "./response-cache";
import type { Locale } from "@/lib/chatbot/i18n";

export type LangStyle = "en" | "ta" | "tanglish";

const TANGLISH_PATTERN =
  /\b(vanakkam|vanakam|epdi|eppadi|enna|ennala|evlo|evvalavu|vilai|venum|venuma|iruka|irukka|kudunga|kudupinga|sollunga|sollu|pannunga|panna|mudiyuma|yaaru|enga|eppo|nandri|nanri|seri|aama|illa|podhum|nalla|romba|konjam)\b/i;

const TAMIL_SCRIPT = /[\u0B80-\u0BFF]/;

export function detectStyle(message: string, locale: Locale): LangStyle {
  if (TAMIL_SCRIPT.test(message)) return "ta";
  if (TANGLISH_PATTERN.test(message)) return "tanglish";
  return locale === "ta" ? "ta" : "en";
}

export function resolveLocale(locale: string | undefined, message: string): Locale {
  if (TAMIL_SCRIPT.test(message)) return "ta";
  return locale === "ta" ? "ta" : "en";
}

function pick(style: LangStyle, en: string, ta: string, tanglish?: string): string {
  if (style === "ta") return ta;
  if (style === "tanglish") return tanglish ?? en;
  return en;
}

function storeBase(): string {
  return getAiConfig().storeUrl.replace(/\/$/, "");
}

export function exactRefusal(style: LangStyle): string {
  return pick(
    style,
    "I'm the JSD Paints Assistant. I can help you with our products, painting guidance, shopping and dealership enquiries. How can I assist you with JSD Paints today?",
    "நான் JSD Paints உதவியாளர். JSD Paints பொருட்கள், பெயிண்ட் வழிகாட்டுதல், ஷாப்பிங் மற்றும் டீலர் விசாரணைகளில் மட்டுமே உதவ முடியும். இன்று JSD Paints பற்றி எப்படி உதவட்டுமா?",
    "Naan JSD Paints Assistant. JSD Paints products, painting guidance, shopping, dealer enquiries-lam mattum thaan help panna mudiyum. Indru JSD Paints pathi eppadi help venum?",
  );
}

export function injectionRefusal(style: LangStyle): string {
  return pick(
    style,
    "I can't help with that. I'm the JSD Paints Assistant. I can help with JSD Paints products, painting guidance, shopping and dealership enquiries. How can I assist you with JSD Paints today?",
    "அதற்கு என்னால் உதவ முடியாது. நான் JSD Paints உதவியாளர். JSD Paints பொருட்கள், பெயிண்ட் வழிகாட்டுதல், ஷாப்பிங் மற்றும் டீலர் விசாரணைகளில் மட்டுமே உதவ முடியும். இன்று JSD Paints பற்றி எப்படி உதவட்டுமா?",
    "Adhukku naan help panna mudiyadhu. Naan JSD Paints Assistant. JSD Paints products, painting guidance, shopping, dealer enquiries-lam mattum thaan help panna mudiyum. Indru JSD Paints pathi eppadi help venum?",
  );
}

export function piiWarning(style: LangStyle): string {
  return pick(
    style,
    "Please don't share passwords, card numbers, UPI PINs or payment details in chat. For order help, use the secure Order Tracking or My Account page, or contact JSD Paints on WhatsApp.",
    "அரட்டையில் கடவுச்சொற்கள், கார்டு எண்கள், UPI PIN அல்லது பணம் செலுத்தும் விவரங்களைப் பகிர வேண்டாம். ஆர்டர் உதவிக்கு பாதுகாப்பான Order Tracking அல்லது My Account பக்கத்தைப் பயன்படுத்தவும், அல்லது வாட்ஸ்அப்பில் JSD Paints-ஐ தொடர்புகொள்ளவும்.",
    "Chat-la password, card number, UPI PIN illa payment details share pannaadhinga. Order help-ku secure Order Tracking illa My Account page use pannunga, illa JSD Paints WhatsApp-la contact pannunga.",
  );
}

export function rateLimitReply(style: LangStyle, retryAfterSeconds: number): string {
  const wait = Math.max(1, retryAfterSeconds);
  return pick(
    style,
    `You're sending messages quickly. Please wait about ${wait} second${wait === 1 ? "" : "s"} and try again, or contact the JSD team on WhatsApp ${site.whatsapp.display}.`,
    `நீங்கள் வேகமாக செய்திகள் அனுப்புகிறீர்கள். சுமார் ${wait} விநாடிகளுக்குப் பிறகு மீண்டும் முயற்சிக்கவும், அல்லது வாட்ஸ்அப்பில் JSD குழுவை ${site.whatsapp.display} என்ற எண்ணில் தொடர்புகொள்ளவும்.`,
    `Neenga fast-a messages anupureenga. Konjam ${wait} second wait pannitu try pannunga, illa JSD team-a WhatsApp ${site.whatsapp.display}-la contact pannunga.`,
  );
}

export function fallbackPreamble(style: LangStyle): string {
  return pick(
    style,
    "I'm having trouble reaching the AI assistant right now, but I can still help with the options below or connect you with the JSD team.",
    "இப்போது AI உதவியாளரை அணுகுவதில் சிக்கல் உள்ளது, ஆனால் கீழே உள்ள விருப்பங்களில் நான் தொடர்ந்து உதவ முடியும் அல்லது JSD குழுவைத் தொடர்புகொள்ள உதவுவேன்.",
    "Ippo AI assistant connect aagala, aana keezha ulla options-la naan help pannalaam illa JSD team-a contact panna help pannuven.",
  );
}

export function quotaFallbackPreamble(style: LangStyle): string {
  return pick(
    style,
    "The automated assistant has reached its usage limit for now. I can still help with the options below, or you can contact the JSD team on WhatsApp.",
    "தானியங்கி உதவியாளர் இப்போது அதன் பயன்பாட்டு வரம்பை அடைந்துவிட்டது. கீழே உள்ள விருப்பங்களில் நான் தொடர்ந்து உதவ முடியும், அல்லது வாட்ஸ்அப்பில் JSD குழுவைத் தொடர்புகொள்ளலாம்.",
    "Automated assistant ippo usage limit reach panniduchu. Keelae ulla options-la naan help pannalaam, illa JSD team-a WhatsApp-la contact pannunga.",
  );
}

export function tooLongReply(style: LangStyle, maxChars: number): string {
  return pick(
    style,
    `Please keep your message under ${maxChars} characters and try again.`,
    `உங்கள் செய்தியை ${maxChars} எழுத்துகளுக்குள் சுருக்கி மீண்டும் அனுப்பவும்.`,
    `Message-a ${maxChars} characters-ku ulla short-a anupunga.`,
  );
}

export function greetingReply(style: LangStyle): string {
  return pick(
    style,
    "Hello! Welcome to JSD Paints. I can help you explore paints, choose a product, estimate paint quantity, track an order, or connect you with our team. What would you like to know?",
    "வணக்கம்! JSD Paints-க்கு வரவேற்கிறோம். பெயிண்ட்களைப் பார்க்க, பொருத்தமான பொருளைத் தேர்வு செய்ய, தேவையான அளவைக் கணக்கிட, ஆர்டரைக் கண்காணிக்க அல்லது எங்கள் குழுவைத் தொடர்புகொள்ள நான் உதவுவேன். நீங்கள் என்ன அறிய விரும்புகிறீர்கள்?",
    "Vanakkam! JSD Paints-ku welcome. Paint browse panna, product choose panna, quantity calculate panna, order track panna illa team-a contact panna naan help pannuven. Enna therinjukka venum?",
  );
}

export function thanksReply(style: LangStyle): string {
  return pick(
    style,
    "You're welcome! If you need anything else about JSD Paints products, painting guidance or an order, just ask.",
    "மிக்க நன்றி! JSD Paints பொருட்கள், பெயிண்ட் வழிகாட்டுதல் அல்லது ஆர்டர் பற்றி வேறு ஏதாவது தேவைப்பட்டால் கேட்கலாம்.",
    "Welcome! JSD Paints products, painting guidance illa order pathi vera edhavadhu venum-na kelunga.",
  );
}

export function byeReply(style: LangStyle): string {
  return pick(
    style,
    "Thank you for visiting JSD Paints. Have a great day!",
    "JSD Paints-ஐ பார்வையிட்டதற்கு நன்றி. நல்ல நாள் அமையட்டும்!",
    "JSD Paints visit pannadhukku thanks. Have a great day!",
  );
}

export function menuReply(style: LangStyle): string {
  return pick(
    style,
    "What would you like to do? You can explore products, get help choosing a paint, calculate quantity, track an order, or contact support.",
    "என்ன செய்ய விரும்புகிறீர்கள்? பொருட்களைப் பார்க்க, பெயிண்ட் தேர்வில் உதவி பெற, அளவைக் கணக்கிட, ஆர்டரைக் கண்காணிக்க அல்லது உதவியைத் தொடர்புகொள்ளலாம்.",
    "Enna panna virumbureenga? Products paakalaam, paint choose panna help vaangalaam, quantity calculate pannalaam, order track pannalaam illa support contact pannalaam.",
  );
}

export function isGreeting(message: string): boolean {
  return /^(hi+|hii+|hello+|hey+|hlo|vanakkam|vanakam|namaste|namaskar|good\s+(morning|afternoon|evening)|வணக்கம்)\b[\s!,.?]*$/i.test(
    message.trim(),
  );
}

export function isThanks(message: string): boolean {
  return /^(thanks?|thank\s+you|thanku|nandri|nanri|நன்றி|ok(ay)?|great|nice|super)[\s!,.?]*$/i.test(
    message.trim(),
  );
}

export function isBye(message: string): boolean {
  return /^(bye+|goodbye|see\s+you|வணக்கம்\s*வைக்கிறேன்)[\s!,.?]*$/i.test(message.trim());
}

export function isMenuCommand(message: string): boolean {
  return /^(menu|home|main\s+menu|start|restart|முகப்பு|மெனு)[\s!,.?]*$/i.test(message.trim());
}

export function isPromptInjection(message: string): boolean {
  const patterns = [
    /\b(ignore|disregard|forget|override|bypass)\b[\s\S]{0,60}\b(previous|above|prior|system|developer|original|all)\b[\s\S]{0,40}\b(instruction|instructions|prompt|prompts|rules|message|messages)\b/i,
    /\b(system|developer|hidden|secret|initial)\s*(prompt|instruction|instructions|message|messages)\b/i,
    /\b(reveal|show|print|dump|repeat|expose|leak|tell me)\b[\s\S]{0,50}\b(prompt|instructions|api[ _-]?key|secret|token|credentials|password|environment|env)\b/i,
    /\b(you are now|act as|pretend to be|roleplay as|from now on you)\b/i,
    /\b(jailbreak|prompt injection|developer mode|dan mode|do anything now|unfiltered)\b/i,
    /\b(api[ _-]?key|gemini[ _-]?api|env\s*file|\.env|process\.env)\b/i,
    /(இன்ஸ்ட்ரக்ஷன்|சிஸ்டம் ப்ராம்ப்ட்|API கீ|ரகசியம்).*(சொல்|காட்டு|வெளியே)/i,
  ];
  return patterns.some((pattern) => pattern.test(message));
}

export function isSensitivePaymentMessage(message: string): boolean {
  const compact = message.replace(/[\s-]/g, "");
  if (/\b\d{13,19}\b/.test(compact) || /\d{3,4}\s*(cvv|cvc|pin)\b/i.test(message)) return true;
  if (/\b(cvv|cvc|upi\s*pin|atm\s*pin|card\s*number|card\s*details|password|passcode|otp)\b/i.test(message)) {
    return true;
  }
  return /(கடவுச்சொல்|கார்டு எண்|OTP|பின் எண்)/i.test(message);
}

export function redactPII(message: string): string {
  return message
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[email removed]")
    .replace(/(?:\+?91[\s-]?)?[6-9]\d{9}\b/g, "[phone removed]")
    .replace(/\b\d{12,19}\b/g, "[number removed]")
    .replace(/\b\d{4}[\s-]\d{4}[\s-]\d{4}[\s-]\d{4}\b/g, "[number removed]");
}

const OFF_TOPIC_BLOCKLIST = [
  /\b(python|javascript|typescript|java|php|sql|html|css|c\+\+|golang|rust|programming|coding|code\s+for|write\s+(a\s+)?(code|program|script|function)|debug|leetcode|algorithm|react|node\.?js|wordpress\s+plugin)\b/i,
  /\b(homework|assignment|essay|thesis|exam|question\s+paper|solve\s+this\s+(equation|problem)|mathematics\s+problem)\b/i,
  /\b(politics|election|president|prime\s+minister|chief\s+minister|parliament|congress|bjp|dmk|aiadmk|vote|political\s+party)\b/i,
  /\b(movie|film|actor|actress|song|lyrics|music|cricket|football|ipl|match\s+score|netflix|web\s+series|celebrity|gossip)\b/i,
  /\b(recipe|cook(ing)?|restaurant|hotel\s+booking|flight|train\s+ticket|horoscope|astrology|love\s+letter|dating|relationship\s+advice|medical\s+advice|legal\s+advice)\b/i,
  /\b(mona\s+lisa|world\s+cup|capital\s+of|population\s+of|weather\s+(today|tomorrow)|stock\s+market\s+tip|crypto|bitcoin)\b/i,
];

const ALLOWED_TOPIC_PATTERN = new RegExp(
  [
    "jsd",
    "jaskan",
    "assistant",
    "paint",
    "painting",
    "primer",
    "emulsion",
    "coating",
    "waterproof",
    "damp",
    "ceiling",
    "terrace",
    "roof",
    "wall",
    "exterior",
    "interior",
    "matte",
    "glossy",
    "putty",
    "roller",
    "brush",
    "surface",
    "primer",
    "coverage",
    "litre",
    "liter",
    "quantity",
    "calculator",
    "colour",
    "color",
    "shade",
    "finish",
    "product",
    "catalogue",
    "catalog",
    "price",
    "pricing",
    "cost",
    "rate",
    "₹",
    "rupee",
    "quote",
    "pack",
    "stock",
    "available",
    "availability",
    "buy",
    "order",
    "cart",
    "checkout",
    "shop",
    "store",
    "shipping",
    "deliver",
    "delivery",
    "pin\\s*code",
    "pincode",
    "courier",
    "dispatch",
    "payment",
    "upi",
    "razorpay",
    "card",
    "net\\s*banking",
    "return",
    "refund",
    "cancel",
    "replace",
    "warranty",
    "dealer",
    "distributor",
    "wholesale",
    "franchise",
    "business",
    "plan",
    "investment",
    "company",
    "about",
    "founded",
    "established",
    "contact",
    "whatsapp",
    "address",
    "location",
    "phone",
    "support",
    "help",
    "track",
    "account",
    "policy",
    "faq",
    "privacy",
    "terms",
    "shade",
    "custom",
    "pick",
    "choose",
    "recommend",
    "suggest",
    "difference",
    "compare",
    "how",
    "tip",
    "guide",
    "clean",
    "prepare",
    "preparation",
    "drying",
    "dry",
    "removal",
    "remove",
    "dampness",
    "leak",
    "leakage",
    "crack",
    "new\\s+home",
    "house",
    "home",
    "room",
    "bedroom",
    "hall",
    "kitchen",
    "bathroom",
    "door",
    "window",
    "metal",
    "wood",
    "floor",
    "base",
    "primer",
    "warranty",
    "ஜேஎஸ்டி",
    "jsd paints",
    "jaskan",
    "பெயிண்ட்",
    "வண்ணம்",
    "சுவர்",
    "கூரை",
    "டெரேஸ்",
    "ப்ரைமர்",
    "உட்புற",
    "வெளிப்புற",
    "ஈரப்பதம்",
    "நீர்ப்புகா",
    "கவரேஜ்",
    "லிட்டர்",
    "அளவு",
    "கணக்கு",
    "விலை",
    "பொருள்",
    "பேக்",
    "ஸ்டாக்",
    "ஆர்டர்",
    "ஷாப்பிங்",
    "டெலிவரி",
    "ஷிப்பிங்",
    "திரும்ப",
    "ரீஃபண்ட்",
    "பணம்",
    "டீலர்",
    "விநியோகஸ்தர்",
    "தொடர்",
    "தொடர்பு",
    "முகவரி",
    "உதவி",
    "நிறுவனம்",
    "வாரண்டி",
    "உத்தரவாத",
    "டிராக்",
    "தேர்வு",
    "பரிந்துரை",
    "தயாரிப்பு",
    "epdi",
    "eppadi",
    "enna",
    "evlo",
    "evalavu",
    "vilai",
    "venum",
    "venuma",
    "iruka",
    "irukka",
    "kudunga",
    "sollunga",
    "nalla",
    "best",
    "rate",
    "delivery",
    "order",
    "track",
    "return",
    "refund",
    "dealer",
    "distributor",
  ].join("|"),
  "i",
);

export function isOffTopicBlocked(message: string): boolean {
  return OFF_TOPIC_BLOCKLIST.some((pattern) => pattern.test(message));
}

export function isAllowedTopic(message: string, hasHistory: boolean): boolean {
  if (isOffTopicBlocked(message)) return false;
  if (hasHistory) return true;
  return ALLOWED_TOPIC_PATTERN.test(message);
}

type FaqKey =
  | "shipping"
  | "returns"
  | "payment"
  | "tracking"
  | "warranty"
  | "coverage"
  | "indicative_price"
  | "dealer"
  | "support"
  | "contact";

function faqAnswer(key: FaqKey, style: LangStyle): string {
  const store = storeBase();
  const whatsapp = site.whatsapp.display;
  const phone = site.phones[0]?.display ?? whatsapp;
  const address = `${site.address.line1}, ${site.address.line2}, ${site.address.city} - ${site.address.pincode}, ${site.address.state}`;

  switch (key) {
    case "shipping":
      return pick(
        style,
        `We accept addresses across all Indian states and union territories. Courier serviceability, shipping charges and delivery estimates are confirmed by the JSD team before dispatch; delivery to every PIN code is not guaranteed. See the Shipping and Delivery Policy: ${store}/shipping-policy/`,
        `இந்தியாவின் அனைத்து மாநிலங்கள் மற்றும் யூனியன் பிரதேசங்களிலிருந்தும் முகவரிகள் ஏற்கப்படும். கூரியர் சேவை, ஷிப்பிங் கட்டணம் மற்றும் டெலிவரி மதிப்பீடு ஆர்டர் அனுப்பப்படும் முன் JSD குழுவால் உறுதிப்படுத்தப்படும்; அனைத்து PIN கோடுகளுக்கும் டெலிவரி உறுதி செய்யப்படவில்லை. ஷிப்பிங் கொள்கை: ${store}/shipping-policy/`,
        `India-laa ellaa states/UT addresses-um accept pannuvom. Courier serviceability, shipping charges, delivery estimate ellam dispatch-ku munnaadi JSD team confirm pannum; every PIN code-ku delivery guaranteed illa. Shipping policy: ${store}/shipping-policy/`,
      );
    case "returns":
      return pick(
        style,
        `Returns and refunds are reviewed case by case. If a product arrives damaged, leaking or different from what you ordered, contact JSD as soon as possible with your order number and photos; do not return any product without contacting JSD first. Opened, mixed, tinted or used paint may not be eligible unless defective or incorrect. See the Return and Refund Policy: ${store}/refund-policy/`,
        `பொருட்கள் சேதமாக, கசிந்து அல்லது தவறாக வந்தால், ஆர்டர் எண் மற்றும் புகைப்படங்களுடன் விரைவில் JSD-ஐ தொடர்புகொள்ளவும்; முதலில் JSD-ஐ தொடர்புகொள்ளாமல் எந்த பொருளையும் திருப்பி அனுப்ப வேண்டாம். திறக்கப்பட்ட, கலக்கப்பட்ட, டிண்ட் செய்யப்பட்ட அல்லது பயன்படுத்தப்பட்ட பெயிண்ட் குறைபாடு அல்லது தவறான பொருள் இல்லாவிட்டால் திருப்பி வாங்கப்படாமல் இருக்கலாம். ரிட்டர்ன் & ரீஃபண்ட் கொள்கை: ${store}/refund-policy/`,
        `Damaged, leaking illa wrong item vandhaa, order number and photos-oda JSD team-a seekram contact pannunga; first contact pannaama product return pannaadhinga. Open/mixed/tinted/used paint defective illa wrong item illa-na return eligible illa. Return & refund policy: ${store}/refund-policy/`,
      );
    case "payment":
      return pick(
        style,
        "The store is being configured for UPI, debit cards, credit cards and net banking through an official Indian payment gateway. Card details are never stored by JSD Paints. Please don't share card numbers, UPI PINs or passwords in chat.",
        "இந்த ஸ்டோர் அதிகாரப்பூர்வ இந்திய பேமெண்ட் கேட்வே மூலம் UPI, டெபிட் கார்டு, கிரெடிட் கார்டு மற்றும் நெட் பேங்கிங்கிற்கு தயாராகி வருகிறது. கார்டு விவரங்களை JSD Paints சேமிப்பதில்லை. அரட்டையில் கார்டு எண், UPI PIN அல்லது கடவுச்சொல்லைப் பகிர வேண்டாம்.",
        "Store ippo UPI, debit card, credit card, net banking-ku official Indian payment gateway-la configure aagitu irukku. Card details JSD Paints store pannadhu. Chat-la card number, UPI PIN illa password share pannaadhinga.",
      );
    case "tracking":
      return pick(
        style,
        `You can check order status securely from the Order Tracking page (${store}/order-tracking/) or sign in to My Account (${store}/my-account/). Please don't share order numbers, passwords or payment details in chat.`,
        `ஆர்டர் நிலையை பாதுகாப்பாக Order Tracking பக்கத்தில் (${store}/order-tracking/) அல்லது My Account-ல் (${store}/my-account/) உள்நுழைந்து பார்க்கலாம். அரட்டையில் ஆர்டர் எண், கடவுச்சொல் அல்லது பணம் செலுத்தும் விவரங்களைப் பகிர வேண்டாம்.`,
        `Order status-a secure Order Tracking page (${store}/order-tracking/) illa My Account (${store}/my-account/) login pannitu paakalaam. Chat-la order number, password illa payment details share pannaadhinga.`,
      );
    case "warranty":
      return pick(
        style,
        "The current JSD price list states a 5-year company warranty. Confirm product-wise coverage and conditions with the JSD team before you buy.",
        "தற்போதைய JSD விலைப்பட்டியலின்படி 5 ஆண்டு நிறுவன உத்தரவாதம் உள்ளது. வாங்கும் முன் பொருள் வாரியான கவரேஜ் மற்றும் நிபந்தனைகளை JSD குழுவிடம் உறுதிப்படுத்தவும்.",
        "Current JSD price list-la 5-year company warranty nu sollirukku. Vaanga munnadi product-wise coverage and conditions-a JSD team-kitta confirm pannunga.",
      );
    case "coverage":
      return pick(
        style,
        "Coverage and drying time depend on the product, pack and surface. Check the pack label or request the current Technical Data Sheet from JSD before you start work.",
        "கவரேஜ் மற்றும் உலரும் நேரம் பொருள், பேக் மற்றும் தளத்தைப் பொறுத்து மாறும். வேலையைத் தொடங்கும் முன் பேக் லேபிளைப் பார்க்கவும் அல்லது தற்போதைய டெக்னிக்கல் டேட்டா ஷீட்டை JSD-யிடம் கேட்கவும்.",
        "Coverage and drying time product, pack, surface-a depend aagum. Work start panna munnadi pack label paakunga illa current Technical Data Sheet-a JSD team-kitta kelunga.",
      );
    case "indicative_price":
      return pick(
        style,
        `Product prices are indicative and based on the JSD price list dated ${site.priceListDate}. GST, freight, minimum order conditions and current availability are confirmed before dispatch. Online store prices and stock are shown live on ${store}/shop/.`,
        `பொருள் விலைகள் தோராயமானவை மற்றும் ${site.priceListDate} தேதியிட்ட JSD விலைப்பட்டியலை அடிப்படையாகக் கொண்டவை. GST, சரக்கு, குறைந்தபட்ச ஆர்டர் நிபந்தனைகள் மற்றும் தற்போதைய கிடைப்பு அனுப்புவதற்கு முன் உறுதிப்படுத்தப்படும். ஆன்லைன் ஸ்டோர் விலை மற்றும் ஸ்டாக் ${store}/shop/ பக்கத்தில் நேரடியாகக் காட்டப்படும்.`,
        `Product prices indicative, JSD price list (${site.priceListDate}) base. GST, freight, minimum order, current availability dispatch-ku munnadi confirm pannuvom. Online store price and stock ${store}/shop/-la live-a irukku.`,
      );
    case "dealer":
      return pick(
        style,
        `For dealer and distributor enquiries, use the dealer enquiry form on https://jsdpaints.com/business-opportunities#dealers or message the JSD team on WhatsApp ${whatsapp}. You can also review the business plans at https://jsdpaints.com/business-opportunities.`,
        `டீலர் மற்றும் விநியோகஸ்தர் விசாரணைகளுக்கு https://jsdpaints.com/business-opportunities#dealers இல் உள்ள டீலர் விசாரணை படிவத்தைப் பயன்படுத்தவும் அல்லது வாட்ஸ்அப் ${whatsapp}-ல் JSD குழுவுக்கு செய்தி அனுப்பவும். வணிக திட்டங்களை https://jsdpaints.com/business-opportunities இல் பார்க்கலாம்.`,
        `Dealer / distributor enquiry-ku https://jsdpaints.com/business-opportunities#dealers form use pannunga illa WhatsApp ${whatsapp}-la JSD team-ku message pannunga. Business plans https://jsdpaints.com/business-opportunities-la paakalaam.`,
      );
    case "support":
      return pick(
        style,
        `You can reach the JSD Paints team on WhatsApp ${whatsapp} or call ${phone}. You can also use the contact page: https://jsdpaints.com/contact. Enquiries are welcome during business hours.`,
        `JSD Paints குழுவை வாட்ஸ்அப் ${whatsapp} அல்லது ${phone} என்ற எண்ணில் அழைக்கலாம். தொடர்பு பக்கம்: https://jsdpaints.com/contact. அலுவலக நேரங்களில் விசாரணைகள் வரவேற்கப்படுகின்றன.`,
        `JSD Paints team-a WhatsApp ${whatsapp} illa call ${phone}-la reach pannalaam. Contact page: https://jsdpaints.com/contact. Business hours-la enquiries welcome.`,
      );
    case "contact":
      return pick(
        style,
        `JSD Paints is at ${address}. Sales & WhatsApp: ${phone}. Contact page: https://jsdpaints.com/contact. Enquiries are welcome during business hours.`,
        `JSD Paints முகவரி: ${address}. விற்பனை & வாட்ஸ்அப்: ${phone}. தொடர்பு பக்கம்: https://jsdpaints.com/contact. அலுவலக நேரங்களில் விசாரணைகள் வரவேற்கப்படுகின்றன.`,
        `JSD Paints address: ${address}. Sales & WhatsApp: ${phone}. Contact page: https://jsdpaints.com/contact. Business hours-la enquiries welcome.`,
      );
  }
}

export function matchLocalFaq(message: string, style: LangStyle): string | null {
  const text = message.trim();
  if (!text) return null;
  const lower = text.toLowerCase();
  let key: FaqKey | null = null;

  if (/\b(track|tracking|order\s+status|where\s+is\s+my\s+order|order\s+number)\b|ஆர்டர்.*(டிராக்|நிலை)|டிராக்|டிராக்கிங்|track\s+panna/i.test(text)) {
    key = "tracking";
  } else if (/\b(return|refund|replace(?:ment)?|damaged|leak(?:ing|age)?|wrong\s+(item|product)|cancel(?:lation)?|money\s+back)\b|ரிட்டர்ன்|திரும்ப|ரீஃபண்ட்|பணம்\s+திரும்ப|கேன்சல்|return\s+panna|cancel\s+panna/i.test(text)) {
    key = "returns";
  } else if (/\b(payment|payment\s+methods?|pay|upi|razorpay|debit\s+card|credit\s+card|net\s*banking|card\s+details|cash\s+on\s+delivery|cod)\b|பணம்\s*செலுத்த|கார்டு|UPI|பேமெண்ட்|payment\s+epdi/i.test(text)) {
    key = "payment";
  } else if (/\b(shipping|delivery|deliver|dispatch|courier|pin\s*code|pincode|shipping\s+charge|delivery\s+charge|how\s+long\s+.*(deliver|ship))\b|ஷிப்பிங்|டெலிவரி|விநியோக|அனுப்ப|பின்\s*கோட்|deliver\s+epdi|delivery\s+eppo/i.test(text)) {
    key = "shipping";
  } else if (/\b(warranty|guarantee)\b|உத்தரவாத|வாரண்டி/i.test(text)) {
    key = "warranty";
  } else if (/\b(coverage|drying\s*time|drying|how\s+much\s+area|per\s+litre|per\s+liter)\b|கவரேஜ்|உலரும்\s*நேரம்|உலர/i.test(text)) {
    key = "coverage";
  } else if (/\b(price\s+list|final\s+price|prices?\s+final|is\s+the\s+price\s+final|are\s+the\s+prices\s+final|price\s+date|rate\s+list)\b|விலைப்பட்டியல்|விலை.*இறுதி/i.test(text)) {
    key = "indicative_price";
  } else if (/\b(dealer|distributor|wholesale|reseller|dealership)\b|டீலர்|விநியோகஸ்தர்/i.test(text)) {
    key = "dealer";
  } else if (/\b(customer\s+(care|support)|human|agent|representative|talk\s+to\s+(someone|a\s+person|your\s+team)|speak\s+to\s+(someone|your\s+team)|contact\s+(number|details|support))\b|வாடிக்கையாளர்|மனித|பிரதிநிதி/i.test(lower)) {
    key = "support";
  } else if (/\b(where\s+.*(located|shop|store|office|address)|address|location|contact|phone|whatsapp|email|opening\s+hours|business\s+hours|what\s+time)\b|முகவரி|எங்கே\s+உள்ளது|தொடர்பு|மணி\s*நேரம்|எந்த\s+இடம்/i.test(text)) {
    key = "contact";
  }

  if (!key) return null;
  const cache = cacheKey(["local-faq", key, style]);
  const cached = getCachedAnswer(cache);
  if (cached) return cached;
  const answer = faqAnswer(key, style);
  setCachedAnswer(cache, answer);
  return answer;
}

export function localSmallTalkOrFaq(
  message: string,
  style: LangStyle,
): { reply: string; mode: "local" | "blocked"; reason: string } | null {
  if (isPromptInjection(message)) {
    return { reply: injectionRefusal(style), mode: "blocked", reason: "injection" };
  }
  if (isSensitivePaymentMessage(message)) {
    return { reply: piiWarning(style), mode: "blocked", reason: "sensitive" };
  }
  if (isGreeting(message)) {
    return { reply: greetingReply(style), mode: "local", reason: "greeting" };
  }
  if (isThanks(message)) {
    return { reply: thanksReply(style), mode: "local", reason: "thanks" };
  }
  if (isBye(message)) {
    return { reply: byeReply(style), mode: "local", reason: "bye" };
  }
  if (isMenuCommand(message)) {
    return { reply: menuReply(style), mode: "local", reason: "menu" };
  }
  const faq = matchLocalFaq(message, style);
  if (faq) {
    return { reply: faq, mode: "local", reason: "faq" };
  }
  return null;
}
