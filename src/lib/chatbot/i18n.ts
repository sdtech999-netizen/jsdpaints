export type Locale = "en" | "ta";

const en = {
  appName: "JSD Paints Assistant",
  appSubtitle: "AI paint guide",
  launcherLabel: "Chat with us",
  openLabel: "Open JSD Paints Assistant chat",
  restartLabel: "Restart conversation",
  minimizeLabel: "Minimize chat",
  closeLabel: "Close chat",
  languageLabel: "Language",
  langEnglish: "English",
  langTamil: "தமிழ்",
  onlineLabel: "Online",
  inputPlaceholder: "Type a message…",
  inputPlaceholderArea: "Enter area in sq ft…",
  inputPlaceholderCoats: "Enter number of coats…",
  inputPlaceholderCoverage: "Enter label coverage (sq ft/L)…",
  sendLabel: "Send message",
  quickRepliesLabel: "Quick replies",
  disclaimer:
    "AI assistant for JSD Paints. Replies may be automated — verify prices and specifications with JSD. Please don't share passwords, card or payment details.",
  thinkingLabel: "JSD is typing…",
  fallbackNotice:
    "I'm having trouble reaching the AI assistant right now, but I can still help with the options below or connect you with the JSD team.",

  welcome:
    "Hi! I'm the JSD Paints Assistant. I can help you explore paints, choose a product, estimate how much paint you need, or connect you with our team. What would you like to do?",
  homePrompt: "What would you like to do?",
  fallback:
    "I'm a simple guide, so I didn't quite catch that. Pick an option below, or ask about products, paint quantity, dealers, brochures, the online store or support.",

  productsIntro: "Choose a category to explore:",
  categoryIntro: "{category} — choose a product to see details:",
  searchResultsIntro: "Here are the matching products:",
  productPacksLabel: "Available packs",
  productOnRequest: "On request",
  productFrom: "From {price}",
  productPriceNote:
    "Indicative prices from the JSD price list dated {date}. Confirm current price and availability with JSD.",
  viewProduct: "View product page",
  enquireWhatsApp: "Enquire on WhatsApp",
  viewAllInCategory: "View all in this category",
  viewAllProducts: "View all products",
  viewCategoryPage: "View category page",

  chooseIntro: "Where do you want to paint?",
  chooseRangeIntro: "Which range would you prefer?",
  chooseBothNote:
    "Economy products suit value-focused projects; premium products offer a different finish and product range. Here are both options:",
  chooseRecommendIntro: "Based on your choices, here are suitable products:",
  chooseTerraceIntro:
    "For terraces, roofs and damp-prone areas, these products are listed under Damp Proof & Waterproofing:",
  chooseSpecialityIntro: "These speciality coatings are listed in the JSD catalogue:",

  calcIntro:
    "Let's estimate how much paint you need. I'll use the coverage printed on your pack label — JSD does not publish one coverage figure because it varies by product, pack and surface. What are you painting?",
  calcAskArea:
    "What is the paintable area in square feet? Type a number or choose one below.",
  calcAskCoats:
    "How many coats do you plan to apply? Confirm the recommended coats on the pack label or technical data.",
  calcAskCoverage:
    "What coverage does your pack label state, in sq ft per litre? Enter the figure printed on your label — coverage varies by product, pack and surface.",
  calcHelpArea:
    "Measure the width × height of each wall in feet, add the wall areas, then subtract doors and windows. Measure ceilings separately (length × width). Our guide explains the method with an example.",
  calcNoCoverage:
    "JSD does not publish one coverage figure for every product because it varies by product, pack and surface. Check your pack label or ask our team for the current Technical Data Sheet. I won't assume a figure.",
  calcInvalidArea: "Please enter a valid area in square feet, for example 1000.",
  calcInvalidCoats: "Please enter the number of coats as a whole number, for example 2.",
  calcInvalidCoverage:
    "Please enter a valid coverage in sq ft per litre from your pack label, for example 120.",
  calcResult:
    "For {area} sq ft with {coats} coat(s), using a label coverage of {coverage} sq ft/L: base requirement ≈ {base} L. With a suggested 10% wastage allowance: ≈ {total} L. Formula: area × coats ÷ coverage, plus ~10% wastage.",
  calcResultNote:
    "Use the coverage printed on your pack, as real coverage varies by product and surface. Confirm the final quantity and pack sizes with JSD.",
  calcPacks:
    "Pack sizes listed for {category}: {packs}. Ask our team to match the litres to the right packs.",

  dealerIntro:
    "For dealer and distributor enquiries, share your business name, business type, location and expected volume with our team. Use the dealer enquiry form on the Business Opportunities page or message us on WhatsApp.",

  brochuresIntro:
    "Here are the product catalogue and business plan pages where JSD publishes catalogue and brochure details. To request a brochure copy, message the team on WhatsApp.",

  storeIntro: "You can continue to the JSD Paints online store here:",
  storeUnavailable:
    "No online store link is configured on this website right now. You can browse the product catalogue and send your requirement to our team on WhatsApp or through the contact page.",

  supportIntro:
    "Choose a contact option to reach the JSD Paints team. Enquiries are welcome during business hours.",
  supportCallUs: "Call us",
  supportWhatsAppButton: "WhatsApp {number}",
  supportContactPage: "Contact page",

  linkProductCatalogue: "Product catalogue & price list",
  linkBusinessPlans: "Business opportunities overview",
  planBrochureLink: "{code} – {name} brochure details",
  linkPaintGuide: "Guide: How much paint does a house need?",
  linkDealerGuide: "Guide: Starting a paint dealership in Tamil Nadu",
  linkDealerForm: "Dealer enquiry form",
  linkOnlineStore: "Visit online store",

  qrExplore: "Explore products",
  qrChoose: "Help me choose paint",
  qrCalc: "Paint quantity calculator",
  qrDealer: "Dealer / distributor",
  qrBrochures: "Brochures & guides",
  qrStore: "Online store",
  qrSupport: "WhatsApp & support",
  qrMainMenu: "Main menu",
  qrBack: "Back",
  qrBackToCategories: "Back to categories",
  qrChangeSurface: "Change surface",
  qrChangeArea: "Change area",
  qrCalculateAgain: "Calculate again",
  qrAskWhatsApp: "Ask on WhatsApp",
  qrNoCoverage: "I don't know the coverage",
  qrHelpArea: "How to measure area",
  qrViewCategory: "View {category}",
  qrMoreInCategory: "More in {category}",
  qrWhatsAppDealer: "WhatsApp dealer enquiry",
  qrRequestBrochure: "Request brochure on WhatsApp",
  qrBrowseProducts: "Browse products",
  qrContactPage: "Contact page",
  qrDealerEnquiry: "Dealer enquiry",
  qrArea300: "300 sq ft",
  qrArea600: "600 sq ft",
  qrArea1000: "1,000 sq ft",
  qrCoat1: "1 coat",
  qrCoat2: "2 coats",
  qrCoat3: "3 coats",

  surfaceInterior: "Interior walls",
  surfaceExterior: "Exterior walls",
  surfaceCeiling: "Ceiling",
  surfaceTerrace: "Terrace / damp proof",
  surfaceGlossy: "Glossy finish",
  surfacePrimer: "Primer",
  surfacePrimerInterior: "Interior primer",
  surfacePrimerExterior: "Exterior primer",
  surfaceSpeciality: "Speciality / floor",

  chooseRangeEconomy: "Economy (value)",
  chooseRangePremium: "Premium",
  chooseRangeBoth: "Not sure — show both",
  rangeEconomy: "Economy",
  rangePremium: "Premium",
  rangeEnquire: "Enquire",
} as const;

export type MessageKey = keyof typeof en;

const ta: Record<MessageKey, string> = {
  appName: "JSD Paints Assistant",
  appSubtitle: "AI பெயிண்ட் வழிகாட்டி",
  launcherLabel: "அரட்டையிடுங்கள்",
  openLabel: "JSD Paints உதவியாளர் அரட்டையைத் திறக்க",
  restartLabel: "உரையாடலை மறுதொடக்கம் செய்",
  minimizeLabel: "அரட்டையைச் சிறிதாக்கு",
  closeLabel: "அரட்டையை மூடு",
  languageLabel: "மொழி",
  langEnglish: "English",
  langTamil: "தமிழ்",
  onlineLabel: "ஆன்லைன்",
  inputPlaceholder: "செய்தியை உள்ளிடவும்…",
  inputPlaceholderArea: "பரப்பளவை சதுர அடியில் உள்ளிடவும்…",
  inputPlaceholderCoats: "கோட்களின் எண்ணிக்கையை உள்ளிடவும்…",
  inputPlaceholderCoverage: "லேபிள் கவரேஜை உள்ளிடவும் (சதுர அடி/லிட்டர்)…",
  sendLabel: "செய்தியை அனுப்பு",
  quickRepliesLabel: "விரைவு பதில்கள்",
  disclaimer:
    "JSD Paints-க்கான AI உதவியாளர். பதில்கள் தானியங்கியாக இருக்கலாம் — விலை மற்றும் விவரங்களை JSD-யிடம் உறுதிப்படுத்தவும். கடவுச்சொல், கார்டு அல்லது பணம் செலுத்தும் விவரங்களைப் பகிர வேண்டாம்.",
  thinkingLabel: "JSD பதிலளிக்கிறது…",
  fallbackNotice:
    "இப்போது AI உதவியாளரை அணுகுவதில் சிக்கல் உள்ளது, ஆனால் கீழே உள்ள விருப்பங்களில் தொடர்ந்து உதவ முடியும் அல்லது JSD குழுவைத் தொடர்புகொள்ள உதவுவேன்.",

  welcome:
    "வணக்கம்! நான் JSD Paints உதவியாளர். பெயிண்ட்களைப் பார்வையிட, பொருத்தமான பொருளைத் தேர்வு செய்ய, தேவையான பெயிண்ட் அளவைக் கணக்கிட, அல்லது எங்கள் குழுவைத் தொடர்புகொள்ள நான் உதவுவேன். நீங்கள் என்ன செய்ய விரும்புகிறீர்கள்?",
  homePrompt: "அடுத்ததாக என்ன செய்ய விரும்புகிறீர்கள்?",
  fallback:
    "நான் ஒரு எளிய வழிகாட்டி மட்டுமே, அதனால் அதைச் சரியாகப் புரிந்துகொள்ள முடியவில்லை. கீழே உள்ள விருப்பத்தைத் தேர்ந்தெடுக்கவும், அல்லது பொருட்கள், பெயிண்ட் அளவு, டீலர், ப்ரோஷர், ஆன்லைன் ஸ்டோர் அல்லது உதவி பற்றி கேட்கவும்.",

  productsIntro: "பார்க்க வேண்டிய வகையைத் தேர்ந்தெடுக்கவும்:",
  categoryIntro: "{category} — விவரங்களைப் பார்க்க பொருளைத் தேர்ந்தெடுக்கவும்:",
  searchResultsIntro: "பொருந்தும் பொருட்கள் இதோ:",
  productPacksLabel: "கிடைக்கும் பேக்குகள்",
  productOnRequest: "விசாரணையில்",
  productFrom: "{price} முதல்",
  productPriceNote:
    "JSD விலைப்பட்டியல் ({date}) அடிப்படையிலான தோராயமான விலைகள். தற்போதைய விலை மற்றும் கிடைப்பை JSD-யிடம் உறுதிப்படுத்தவும்.",
  viewProduct: "பொருள் பக்கத்தைப் பார்க்க",
  enquireWhatsApp: "வாட்ஸ்அப்பில் விசாரிக்க",
  viewAllInCategory: "இந்த வகையில் அனைத்தையும் பார்க்க",
  viewAllProducts: "அனைத்து பொருட்களையும் பார்க்க",
  viewCategoryPage: "வகை பக்கத்தைப் பார்க்க",

  chooseIntro: "எங்கே பெயிண்ட் அடிக்க விரும்புகிறீர்கள்?",
  chooseRangeIntro: "எந்த ரேஞ்சை விரும்புகிறீர்கள்?",
  chooseBothNote:
    "எகானமி பொருட்கள் மதிப்புக்கு ஏற்றவை; பிரீமியம் பொருட்கள் வேறுபட்ட ஃபினிஷ் மற்றும் ரேஞ்சை வழங்குகின்றன. இரண்டு விருப்பங்களும் இதோ:",
  chooseRecommendIntro: "உங்கள் தேர்வின் அடிப்படையில் பொருத்தமான பொருட்கள்:",
  chooseTerraceIntro:
    "மேற்கூரை, கூரை மற்றும் ஈரப்பதம் பாதிக்கும் பகுதிகளுக்கு, ஈரப்பதம் தடுப்பு & நீர்ப்புகா பூச்சு பிரிவில் உள்ள பொருட்கள்:",
  chooseSpecialityIntro: "JSD பட்டியலில் உள்ள சிறப்பு பூச்சுகள்:",

  calcIntro:
    "தேவையான பெயிண்ட் அளவைக் கணக்கிடுவோம். உங்கள் பேக் லேபிளில் உள்ள கவரேஜைப் பயன்படுத்துவேன் — பொருள், பேக் மற்றும் தளத்தைப் பொறுத்து கவரேஜ் மாறுவதால் JSD ஒரே கவரேஜ் எண்ணை வெளியிடவில்லை. எதற்கு பெயிண்ட் அடிக்கிறீர்கள்?",
  calcAskArea:
    "பெயிண்ட் அடிக்க வேண்டிய பரப்பளவு எத்தனை சதுர அடி? எண்ணை உள்ளிடவும் அல்லது கீழே தேர்ந்தெடுக்கவும்.",
  calcAskCoats:
    "எத்தனை கோட் (பூச்சு) அடிக்க விரும்புகிறீர்கள்? பரிந்துரைக்கப்பட்ட கோட்களை பேக் லேபிள் அல்லது தொழில்நுட்ப விவரங்களில் உறுதிப்படுத்தவும்.",
  calcAskCoverage:
    "உங்கள் பேக் லேபிளில் உள்ள கவரேஜ் எவ்வளவு (சதுர அடி/லிட்டர்)? லேபிளில் அச்சிடப்பட்ட எண்ணை உள்ளிடவும் — பொருள், பேக் மற்றும் தளத்தைப் பொறுத்து கவரேஜ் மாறும்.",
  calcHelpArea:
    "ஒவ்வொரு சுவரின் அகலம் × உயரத்தை அடியில் அளந்து, சுவர் பரப்பளவுகளைக் கூட்டி, கதவு மற்றும் ஜன்னல்களைக் கழிக்கவும். கூரையைத் தனியாக (நீளம் × அகலம்) அளவிடவும். எங்கள் வழிகாட்டியில் ஒரு எடுத்துக்காட்டுடன் முறை விளக்கப்பட்டுள்ளது.",
  calcNoCoverage:
    "பொருள், பேக் மற்றும் தளத்தைப் பொறுத்து கவரேஜ் மாறுவதால், ஒவ்வொரு பொருளுக்கும் ஒரே கவரேஜ் எண்ணை JSD வெளியிடவில்லை. உங்கள் பேக் லேபிளைப் பார்க்கவும் அல்லது தற்போதைய டெக்னிக்கல் டேட்டா ஷீட்டுக்கு எங்கள் குழுவைத் தொடர்புகொள்ளவும். நான் எந்த எண்ணையும் ஊகிக்க மாட்டேன்.",
  calcInvalidArea: "சரியான பரப்பளவை சதுர அடியில் உள்ளிடவும், எடுத்துக்காட்டு 1000.",
  calcInvalidCoats: "கோட்களின் எண்ணிக்கையை முழு எண்ணாக உள்ளிடவும், எடுத்துக்காட்டு 2.",
  calcInvalidCoverage:
    "பேக் லேபிளில் உள்ள சரியான கவரேஜை (சதுர அடி/லிட்டர்) உள்ளிடவும், எடுத்துக்காட்டு 120.",
  calcResult:
    "{area} சதுர அடி, {coats} கோட், லேபிள் கவரேஜ் {coverage} சதுர அடி/லிட்டர்: அடிப்படை தேவை ≈ {base} லிட்டர். சுமார் 10% வீணைச் சேர்த்த பிறகு: ≈ {total} லிட்டர். சூத்திரம்: பரப்பளவு × கோட் ÷ கவரேஜ், + சுமார் 10% வீண்.",
  calcResultNote:
    "உண்மையான கவரேஜ் பொருள் மற்றும் தளத்தைப் பொறுத்து மாறும் என்பதால், பேக்கில் அச்சிடப்பட்ட கவரேஜைப் பயன்படுத்தவும். இறுதி அளவு மற்றும் பேக் அளவுகளை JSD-யிடம் உறுதிப்படுத்தவும்.",
  calcPacks:
    "{category} பிரிவில் உள்ள பேக் அளவுகள்: {packs}. தேவையான லிட்டருக்கு ஏற்ற பேக்குகளைத் தேர்ந்தெடுக்க எங்கள் குழுவைக் கேட்கவும்.",

  dealerIntro:
    "டீலர் மற்றும் விநியோகஸ்தர் விசாரணைகளுக்கு, உங்கள் நிறுவனத்தின் பெயர், வகை, இடம் மற்றும் எதிர்பார்க்கும் அளவை எங்கள் குழுவிடம் பகிரவும். வணிக வாய்ப்புகள் பக்கத்தில் உள்ள டீலர் விசாரணை படிவத்தைப் பயன்படுத்தவும் அல்லது வாட்ஸ்அப்பில் செய்தி அனுப்பவும்.",

  brochuresIntro:
    "JSD தயாரிப்பு பட்டியல் மற்றும் திட்ட ப்ரோஷர் விவரங்களை வெளியிடும் பக்கங்கள் இதோ. ப்ரோஷர் பிரதியைக் கேட்க வாட்ஸ்அப்பில் குழுவுக்கு செய்தி அனுப்பவும்.",

  storeIntro: "JSD Paints ஆன்லைன் ஸ்டோருக்கு இங்கே செல்லலாம்:",
  storeUnavailable:
    "இந்த இணையதளத்தில் தற்போது ஆன்லைன் ஸ்டோர் இணைப்பு அமைக்கப்படவில்லை. பொருட்கள் பட்டியலைப் பார்த்து, உங்கள் தேவையை வாட்ஸ்அப் அல்லது தொடர்பு பக்கத்தின் மூலம் எங்கள் குழுவுக்கு அனுப்பலாம்.",

  supportIntro:
    "JSD Paints குழுவைத் தொடர்புகொள்ள ஒரு வழியைத் தேர்ந்தெடுக்கவும். அலுவலக நேரங்களில் விசாரணைகள் வரவேற்கப்படுகின்றன.",
  supportCallUs: "அழைக்கவும்",
  supportWhatsAppButton: "வாட்ஸ்அப் {number}",
  supportContactPage: "தொடர்பு பக்கம்",

  linkProductCatalogue: "பொருட்கள் பட்டியல் & விலைப்பட்டியல்",
  linkBusinessPlans: "வணிக வாய்ப்புகள் கண்ணோட்டம்",
  planBrochureLink: "{code} – {name} ப்ரோஷர் விவரங்கள்",
  linkPaintGuide: "வழிகாட்டி: வீட்டுக்கு எவ்வளவு பெயிண்ட் தேவை?",
  linkDealerGuide: "வழிகாட்டி: தமிழ்நாட்டில் பெயிண்ட் டீலர்ஷிப் தொடங்குவது",
  linkDealerForm: "டீலர் விசாரணை படிவம்",
  linkOnlineStore: "ஆன்லைன் ஸ்டோருக்குச் செல்ல",

  qrExplore: "பொருட்களைப் பார்க்க",
  qrChoose: "பெயிண்ட் தேர்வில் உதவி",
  qrCalc: "பெயிண்ட் அளவு கணக்கீடு",
  qrDealer: "டீலர் / விநியோகஸ்தர்",
  qrBrochures: "ப்ரோஷர் & வழிகாட்டிகள்",
  qrStore: "ஆன்லைன் ஸ்டோர்",
  qrSupport: "வாட்ஸ்அப் & உதவி",
  qrMainMenu: "முகப்பு மெனு",
  qrBack: "பின்செல்",
  qrBackToCategories: "வகைகளுக்குத் திரும்பு",
  qrChangeSurface: "தளத்தை மாற்று",
  qrChangeArea: "பரப்பளவை மாற்று",
  qrCalculateAgain: "மீண்டும் கணக்கிடு",
  qrAskWhatsApp: "வாட்ஸ்அப்பில் கேட்க",
  qrNoCoverage: "கவரேஜ் எனக்குத் தெரியாது",
  qrHelpArea: "பரப்பளவை அளப்பது எப்படி",
  qrViewCategory: "{category} பார்க்க",
  qrMoreInCategory: "{category} மேலும் பார்க்க",
  qrWhatsAppDealer: "வாட்ஸ்அப்பில் டீலர் விசாரணை",
  qrRequestBrochure: "வாட்ஸ்அப்பில் ப்ரோஷர் கேட்க",
  qrBrowseProducts: "பொருட்களைப் பார்க்க",
  qrContactPage: "தொடர்பு பக்கம்",
  qrDealerEnquiry: "டீலர் விசாரணை",
  qrArea300: "300 சதுர அடி",
  qrArea600: "600 சதுர அடி",
  qrArea1000: "1,000 சதுர அடி",
  qrCoat1: "1 கோட்",
  qrCoat2: "2 கோட்",
  qrCoat3: "3 கோட்",

  surfaceInterior: "உட்புற சுவர்",
  surfaceExterior: "வெளிப்புற சுவர்",
  surfaceCeiling: "கூரை",
  surfaceTerrace: "டெரேஸ் / ஈரப்பதம்",
  surfaceGlossy: "க்ளாசி ஃபினிஷ்",
  surfacePrimer: "ப்ரைமர்",
  surfacePrimerInterior: "உட்புற ப்ரைமர்",
  surfacePrimerExterior: "வெளிப்புற ப்ரைமர்",
  surfaceSpeciality: "சிறப்பு / தரை",

  chooseRangeEconomy: "எகானமி (மதிப்பு)",
  chooseRangePremium: "பிரீமியம்",
  chooseRangeBoth: "உறுதியில்லை — இரண்டையும் காட்டு",
  rangeEconomy: "எகானமி",
  rangePremium: "பிரீமியம்",
  rangeEnquire: "விசாரணை",
};

const dictionaries: Record<Locale, Record<MessageKey, string>> = { en, ta };

export function t(
  locale: Locale,
  key: MessageKey,
  params?: Record<string, string | number>,
): string {
  const template = dictionaries[locale][key] ?? en[key] ?? key;
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (_, name: string) =>
    params[name] === undefined ? "" : String(params[name]),
  );
}

const categoryNames: Record<string, Record<Locale, string>> = {
  "interior-paints": { en: "Interior Paints", ta: "உட்புற பெயிண்ட்கள்" },
  "exterior-paints": { en: "Exterior Paints", ta: "வெளிப்புற பெயிண்ட்கள்" },
  primers: { en: "Primers", ta: "ப்ரைமர்கள்" },
  "damp-proof-waterproofing": {
    en: "Damp Proof & Waterproofing",
    ta: "ஈரப்பதம் தடுப்பு & நீர்ப்புகாப்பு",
  },
  "ceiling-paints": { en: "Ceiling Paints", ta: "கூரை பெயிண்ட்கள்" },
  "glossy-matte-finishes": {
    en: "Glossy & Matte Finishes",
    ta: "க்ளாசி & மேட் ஃபினிஷ்கள்",
  },
  "base-paints": { en: "Base Paints", ta: "பேஸ் பெயிண்ட்கள்" },
  "speciality-coatings": { en: "Speciality Coatings", ta: "சிறப்பு பூச்சுகள்" },
};

export function categoryLabel(slug: string, locale: Locale, fallback: string): string {
  return categoryNames[slug]?.[locale] ?? fallback;
}
