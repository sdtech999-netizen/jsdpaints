"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ExternalLink,
  MessageCircle,
  Minus,
  Palette,
  Phone,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import { usePublicSettings } from "@/hooks/usePublicSettings";
import { site } from "@/data/site";
import { cn, formatINR, whatsappLink } from "@/lib/utils";
import {
  getQuickReplies,
  productListMeta,
  respondToAction,
  respondToText,
  type AssistantSettings,
  type BotContent,
  type FlowState,
  type QuickReply,
} from "@/lib/chatbot/engine";
import {
  getChatCategory,
  getChatProduct,
  type ChatProduct,
} from "@/lib/chatbot/data";
import { categoryLabel, t, type Locale, type MessageKey } from "@/lib/chatbot/i18n";

type ChatMessage =
  | { id: string; role: "bot"; content: BotContent }
  | { id: string; role: "user"; text: string };

const initialBotContent: BotContent = { kind: "text", key: "welcome" };

const headerIconButton =
  "inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/85 transition-colors hover:bg-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun-300";

const linkRowClass =
  "group flex items-center justify-between gap-2 rounded-xl border border-ink/8 bg-white px-3 py-2.5 text-[11.5px] font-bold leading-snug text-ink shadow-[0_10px_24px_-20px_rgba(11,42,69,0.45)] transition-colors hover:border-cobalt/30 hover:bg-cloud/70 hover:text-cobalt";

function BotAvatar() {
  return (
    <span
      className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cobalt to-navy text-white shadow-[0_6px_12px_-8px_rgba(11,42,69,0.7)]"
      aria-hidden="true"
    >
      <Palette className="h-3 w-3" />
    </span>
  );
}

function ProductCardView({
  product,
  locale,
  settings,
}: {
  product: ChatProduct;
  locale: Locale;
  settings: AssistantSettings;
}) {
  const category = getChatCategory(product.category);
  const categoryName = category
    ? categoryLabel(product.category, locale, category.name)
    : product.category;
  const rangeKey: MessageKey =
    product.range === "premium"
      ? "rangePremium"
      : product.range === "economy"
        ? "rangeEconomy"
        : "rangeEnquire";
  const rangeClassName =
    product.range === "premium"
      ? "bg-cloud text-cobalt"
      : product.range === "economy"
        ? "bg-[#eef5f0] text-[#315c44]"
        : "bg-cream text-ink-soft";
  const waHref = whatsappLink(
    settings.whatsapp.number,
    `Hello JSD Paints, I would like to enquire about ${product.name}. Please share current pricing and availability.`,
  );

  return (
    <article className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_16px_34px_-26px_rgba(11,42,69,0.45)]">
      <div
        className="h-1"
        style={{
          background: `linear-gradient(90deg, ${product.accent}, rgba(246, 185, 67, 0.9))`,
        }}
        aria-hidden="true"
      />
      <div className="p-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-cobalt">
            {categoryName}
          </span>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[8.5px] font-extrabold uppercase tracking-[0.08em]",
              rangeClassName,
            )}
          >
            {t(locale, rangeKey)}
          </span>
        </div>
        <h3 className="mt-1.5 font-display text-[14px] font-extrabold leading-snug tracking-[-0.02em] text-ink">
          {product.name}
        </h3>
        <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink-soft">{product.summary}</p>

        <p className="mt-3 text-[9px] font-extrabold uppercase tracking-[0.12em] text-ink-muted">
          {t(locale, "productPacksLabel")}
        </p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {product.packs.map((pack) => (
            <span
              key={pack.size}
              className="inline-flex items-center gap-1 rounded-lg bg-cream px-2 py-1 text-[10.5px] font-bold text-ink-soft"
            >
              {pack.size}
              <span className="text-ink-muted" aria-hidden="true">
                ·
              </span>
              <span className="text-ink">
                {pack.price !== null ? formatINR(pack.price) : t(locale, "productOnRequest")}
              </span>
            </span>
          ))}
        </div>
        <p className="mt-2 text-[9.5px] leading-relaxed text-ink-muted">
          {t(locale, "productPriceNote", { date: site.priceListDate })}
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-cobalt px-3 text-[10.5px] font-bold text-white transition-colors hover:bg-[#0a4a7d]"
          >
            {t(locale, "viewProduct")}
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </Link>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#eef7f5] px-3 text-[10.5px] font-bold text-[#1f6969] transition-colors hover:bg-[#dcefeb]"
          >
            <MessageCircle className="h-3 w-3" aria-hidden="true" />
            {t(locale, "enquireWhatsApp")}
          </a>
        </div>
      </div>
    </article>
  );
}

function ProductListView({
  content,
  locale,
  onAction,
}: {
  content: Extract<BotContent, { kind: "productList" }>;
  locale: Locale;
  onAction: (action: string, label: string) => void;
}) {
  const displayed = content.slugs
    .map((slug) => getChatProduct(slug))
    .filter((product): product is ChatProduct => Boolean(product))
    .slice(0, 5);

  if (!displayed.length) return null;

  return (
    <div className="jsd-chat-msg flex items-start gap-2">
      <BotAvatar />
      <div className="min-w-0 flex-1 space-y-1.5">
        {displayed.map((product) => {
          const meta = productListMeta(product, locale);
          return (
            <button
              key={product.slug}
              type="button"
              onClick={() => onAction(`product:${product.slug}`, product.name)}
              className="group flex w-full items-center justify-between gap-2 rounded-xl border border-ink/8 bg-white px-3 py-2.5 text-left shadow-[0_10px_24px_-20px_rgba(11,42,69,0.45)] transition-colors hover:border-cobalt/30 hover:bg-cloud/60"
            >
              <span className="min-w-0">
                <span className="block font-display text-[12px] font-extrabold leading-snug tracking-[-0.01em] text-ink group-hover:text-cobalt">
                  {product.name}
                </span>
                <span className="mt-0.5 block text-[10px] font-semibold text-ink-muted">
                  {meta.rangeLabel} · {product.packs.map((pack) => pack.size).join(" · ")} ·{" "}
                  {meta.priceLabel}
                </span>
              </span>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 text-cobalt transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          );
        })}
        {content.categorySlug ? (
          <Link
            href={`/products?category=${content.categorySlug}`}
            className="inline-flex items-center gap-1 px-1 pt-0.5 text-[10.5px] font-extrabold text-cobalt hover:underline"
          >
            {t(locale, "viewAllInCategory")}
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        ) : content.slugs.length > 5 ? (
          <Link
            href="/products"
            className="inline-flex items-center gap-1 px-1 pt-0.5 text-[10.5px] font-extrabold text-cobalt hover:underline"
          >
            {t(locale, "viewAllProducts")}
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        ) : null}
      </div>
    </div>
  );
}

function LinksView({
  content,
  locale,
}: {
  content: Extract<BotContent, { kind: "links" }>;
  locale: Locale;
}) {
  return (
    <div className="jsd-chat-msg flex items-start gap-2">
      <BotAvatar />
      <div className="min-w-0 flex-1 space-y-1.5">
        {content.links.map((link) => {
          const label = t(locale, link.labelKey, link.params);
          if (link.external) {
            return (
              <a
                key={`${link.href}-${label}`}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={linkRowClass}
              >
                <span>{label}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-cobalt" aria-hidden="true" />
              </a>
            );
          }
          return (
            <Link key={`${link.href}-${label}`} href={link.href} className={linkRowClass}>
              <span>{label}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-cobalt" aria-hidden="true" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function SupportView({
  locale,
  settings,
}: {
  locale: Locale;
  settings: AssistantSettings;
}) {
  const waHref = whatsappLink(
    settings.whatsapp.number,
    "Hello JSD Paints, I would like to speak with the team about your products.",
  );
  return (
    <div className="jsd-chat-msg flex items-start gap-2">
      <BotAvatar />
      <div className="min-w-0 flex-1 space-y-1.5">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#237575] px-3 py-2.5 text-[11.5px] font-bold text-white shadow-soft transition-colors hover:bg-[#1c6060]"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          {t(locale, "supportWhatsAppButton", { number: settings.whatsapp.display })}
        </a>

        <div className="rounded-xl border border-ink/8 bg-white p-3 shadow-[0_10px_24px_-20px_rgba(11,42,69,0.45)]">
          <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-cobalt">
            {t(locale, "supportCallUs")}
          </p>
          <ul className="mt-1.5 space-y-1.5">
            {settings.phones.map((phone) => (
              <li key={phone.tel}>
                <a
                  href={`tel:${phone.tel}`}
                  className="flex items-start gap-2 text-[11.5px] font-bold text-ink transition-colors hover:text-cobalt"
                >
                  <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cobalt" aria-hidden="true" />
                  <span>
                    {phone.display}
                    <span className="ml-1.5 text-[9.5px] font-medium text-ink-muted">
                      — {phone.label}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <Link href="/contact" className={linkRowClass}>
          <span>{t(locale, "supportContactPage")}</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-cobalt" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

function BotMessageView({
  content,
  locale,
  settings,
  onAction,
}: {
  content: BotContent;
  locale: Locale;
  settings: AssistantSettings;
  onAction: (action: string, label: string) => void;
}) {
  if (content.kind === "product") {
    const product = getChatProduct(content.slug);
    if (!product) return null;
    return (
      <div className="jsd-chat-msg flex items-start gap-2">
        <BotAvatar />
        <div className="min-w-0 flex-1">
          <ProductCardView product={product} locale={locale} settings={settings} />
        </div>
      </div>
    );
  }
  if (content.kind === "productList") {
    return <ProductListView content={content} locale={locale} onAction={onAction} />;
  }
  if (content.kind === "links") {
    return <LinksView content={content} locale={locale} />;
  }
  if (content.kind === "support") {
    return <SupportView locale={locale} settings={settings} />;
  }
  if (content.kind === "aiText") {
    return (
      <div className="jsd-chat-msg flex items-start gap-2">
        <BotAvatar />
        <div className="max-w-[86%] whitespace-pre-wrap break-words rounded-2xl rounded-tl-md border border-ink/8 bg-white px-3.5 py-2.5 text-[13px] leading-relaxed text-ink shadow-[0_10px_24px_-18px_rgba(11,42,69,0.45)]">
          {content.text}
        </div>
      </div>
    );
  }
  return (
    <div className="jsd-chat-msg flex items-start gap-2">
      <BotAvatar />
      <div className="max-w-[86%] rounded-2xl rounded-tl-md border border-ink/8 bg-white px-3.5 py-2.5 text-[13px] leading-relaxed text-ink shadow-[0_10px_24px_-18px_rgba(11,42,69,0.45)]">
        {t(locale, content.key, content.params)}
      </div>
    </div>
  );
}

function UserMessageView({ text }: { text: string }) {
  return (
    <div className="jsd-chat-msg flex justify-end">
      <div className="max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-tr-md bg-gradient-to-br from-cobalt to-[#0d4a79] px-3.5 py-2.5 text-[13px] leading-relaxed text-white shadow-[0_12px_26px_-18px_rgba(11,42,69,0.7)]">
        {text}
      </div>
    </div>
  );
}

function MessageContentToHistory(
  content: BotContent,
  locale: Locale,
): string {
  switch (content.kind) {
    case "text":
      return t(locale, content.key, content.params);
    case "aiText":
      return content.text;
    case "product": {
      const product = getChatProduct(content.slug);
      if (!product) return "";
      return `${product.name}. ${product.summary} Available packs: ${product.packs
        .map((pack) => `${pack.size}${pack.price !== null ? ` ₹${pack.price}` : " price on request"}`)
        .join(", ")}`;
    }
    case "productList":
      return content.slugs
        .map((slug) => getChatProduct(slug)?.name)
        .filter(Boolean)
        .join(", ");
    case "links":
      return content.links
        .map((link) => t(locale, link.labelKey, link.params))
        .join("; ");
    case "support":
      return "JSD Paints contact options";
  }
}

function localSmallTalkReply(value: string, locale: Locale): string | null {
  const text = value.trim();
  if (/^(hi+|hii+|hello+|hey+|hlo|vanakkam|vanakam|namaste|namaskar|good\s+(morning|afternoon|evening)|வணக்கம்)[\s!,.?]*$/i.test(text)) {
    return locale === "ta"
      ? "வணக்கம்! JSD Paints-க்கு வரவேற்கிறோம். பெயிண்ட்களைப் பார்க்க, பொருளைத் தேர்வு செய்ய, அளவைக் கணக்கிட அல்லது எங்கள் குழுவைத் தொடர்புகொள்ள நான் உதவுவேன். நீங்கள் என்ன அறிய விரும்புகிறீர்கள்?"
      : "Hello! Welcome to JSD Paints. I can help you explore paints, choose a product, estimate paint quantity, or connect you with our team. What would you like to know?";
  }
  if (/^(thanks?|thank\s+you|thanku|nandri|nanri|நன்றி|ok(ay)?|great|nice|super)[\s!,.?]*$/i.test(text)) {
    return locale === "ta"
      ? "மிக்க நன்றி! JSD Paints பொருட்கள் அல்லது ஆர்டர் பற்றி வேறு ஏதாவது தேவைப்பட்டால் கேட்கலாம்."
      : "You're welcome! If you need anything else about JSD Paints products or an order, just ask.";
  }
  if (/^(bye+|goodbye|see\s+you|வணக்கம்\s*வைக்கிறேன்)[\s!,.?]*$/i.test(text)) {
    return locale === "ta"
      ? "JSD Paints-ஐ பார்வையிட்டதற்கு நன்றி. நல்ல நாள் அமையட்டும்!"
      : "Thank you for visiting JSD Paints. Have a great day!";
  }
  return null;
}

function getVisitorId(): string {
  try {
    const key = "jsd-chat-visitor";
    const existing = window.localStorage.getItem(key);
    if (existing && /^[A-Za-z0-9_-]{8,64}$/.test(existing)) return existing;
    const generated =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID().replace(/-/g, "")
        : `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`;
    const id = generated.slice(0, 32);
    window.localStorage.setItem(key, id);
    return id;
  } catch {
    return `guest${Date.now().toString(36)}`;
  }
}

export function ChatAssistant() {
  const settingsView = usePublicSettings();
  const settings: AssistantSettings = {
    phones: settingsView.phones,
    whatsapp: settingsView.whatsapp,
  };

  const [isOpen, setIsOpen] = useState(false);
  const [locale, setLocale] = useState<Locale>("en");
  const [flow, setFlow] = useState<FlowState>({ name: "menu" });
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "bot-welcome", role: "bot", content: initialBotContent },
  ]);
  const [draft, setDraft] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const idCounter = useRef(0);
  const panelRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const requestSeq = useRef(0);

  function nextId() {
    idCounter.current += 1;
    return `chat-${Date.now()}-${idCounter.current}`;
  }

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("jsd-chat-locale");
      if (stored === "en" || stored === "ta") setLocale(stored);
    } catch {
      // Storage can be unavailable in privacy modes; default to English.
    }
  }, []);

  function updateLocale(next: Locale) {
    setLocale(next);
    try {
      window.localStorage.setItem("jsd-chat-locale", next);
    } catch {
      // Ignore storage errors.
    }
  }

  function resetConversation() {
    abortRef.current?.abort();
    abortRef.current = null;
    requestSeq.current += 1;
    setIsLoading(false);
    idCounter.current = 0;
    setMessages([{ id: nextId(), role: "bot", content: initialBotContent }]);
    setFlow({ name: "menu" });
    setDraft("");
  }

  function openChat() {
    setIsOpen(true);
    window.requestAnimationFrame(() => panelRef.current?.focus());
  }

  function minimizeChat() {
    setIsOpen(false);
    window.requestAnimationFrame(() => launcherRef.current?.focus());
  }

  function closeChat() {
    setIsOpen(false);
    resetConversation();
    window.requestAnimationFrame(() => launcherRef.current?.focus());
  }

  function restartChat() {
    resetConversation();
    window.requestAnimationFrame(() => panelRef.current?.focus());
  }

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        setIsOpen(false);
        window.requestAnimationFrame(() => launcherRef.current?.focus());
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const body = bodyRef.current;
    if (!body) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    body.scrollTo({
      top: body.scrollHeight,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [messages, flow, locale, isOpen, isLoading]);

  function appendBot(contents: BotContent[]) {
    if (!contents.length) return;
    const additions: ChatMessage[] = contents.map((content) => ({
      id: nextId(),
      role: "bot",
      content,
    }));
    setMessages((current) => [...current, ...additions]);
  }

  function applyResult(messagesToAdd: BotContent[], nextFlow: FlowState, nextLocale?: Locale) {
    setFlow(nextFlow);
    if (nextLocale && nextLocale !== locale) updateLocale(nextLocale);
    appendBot(messagesToAdd);
  }

  function handleAction(action: string, label: string) {
    if (isLoading) return;
    setMessages((current) => [
      ...current,
      { id: nextId(), role: "user", text: label },
    ]);
    const result = respondToAction(action, flow, locale);
    applyResult(result.messages, result.state, result.locale);
  }

  function buildHistory(): Array<{ role: "user" | "assistant"; content: string }> {
    return messages
      .slice(-6)
      .map((message) => ({
        role: message.role === "user" ? ("user" as const) : ("assistant" as const),
        content:
          message.role === "user"
            ? message.text
            : MessageContentToHistory(message.content, locale),
      }))
      .map((item) => ({ ...item, content: item.content.slice(0, 1000) }))
      .filter((item) => item.content.trim().length > 0);
  }

  function shouldUseLocalTextEngine(value: string): boolean {
    const trimmed = value.trim();
    if (/^(tamil|தமிழ்|english|en|menu|home|start|restart|cancel|main menu|back to menu|முகப்பு|மெனு)$/i.test(trimmed)) {
      return true;
    }
    if (
      flow.name === "calc-area" ||
      flow.name === "calc-coats" ||
      flow.name === "calc-coverage"
    ) {
      if (
        /^-?\d[\d,]*(\.\d+)?/.test(trimmed) ||
        /help|measure|don'?t know|do not know|not sure|no idea|whatsapp|support|contact|அளப்பது|அளவீடு|உதவி|தெரியாது|தெரியவில்லை|தொடர்பு/i.test(
          trimmed,
        )
      ) {
        return true;
      }
    }
    return false;
  }

  async function sendToAi(
    value: string,
    history: Array<{ role: "user" | "assistant"; content: string }>,
  ) {
    const controller = new AbortController();
    abortRef.current?.abort();
    abortRef.current = controller;
    requestSeq.current += 1;
    const seq = requestSeq.current;
    const timeout = window.setTimeout(() => controller.abort(), 20_000);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-jsd-visitor": getVisitorId(),
        },
        body: JSON.stringify({
          message: value,
          history,
          locale,
          site: "website",
        }),
        signal: controller.signal,
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        reply?: string;
        message?: string;
      } | null;
      if (seq !== requestSeq.current) return;

      if (response.ok && data?.ok && typeof data.reply === "string" && data.reply.trim()) {
        appendBot([{ kind: "aiText", text: data.reply.trim() }]);
        setFlow({ name: "menu" });
        return;
      }
      if (typeof data?.message === "string" && data.message.trim()) {
        appendBot([{ kind: "aiText", text: data.message.trim() }]);
        setFlow({ name: "menu" });
        return;
      }
      throw new Error("empty reply");
    } catch {
      if (seq !== requestSeq.current) return;
      const fallback = respondToText(value, { name: "menu" }, locale);
      appendBot([
        { kind: "aiText", text: t(locale, "fallbackNotice") },
        ...fallback.messages,
      ]);
      setFlow(fallback.state);
    } finally {
      window.clearTimeout(timeout);
      if (seq === requestSeq.current) {
        abortRef.current = null;
        setIsLoading(false);
      }
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isLoading) return;
    const value = draft.trim();
    if (!value) return;

    const history = buildHistory();
    setMessages((current) => [
      ...current,
      { id: nextId(), role: "user", text: value },
    ]);
    setDraft("");

    const smallTalk = localSmallTalkReply(value, locale);
    if (smallTalk) {
      appendBot([{ kind: "aiText", text: smallTalk }]);
      setFlow({ name: "menu" });
      return;
    }

    if (shouldUseLocalTextEngine(value)) {
      const result = respondToText(value, flow, locale);
      applyResult(result.messages, result.state, result.locale);
      return;
    }

    setIsLoading(true);
    await sendToAi(value, history);
  }

  function handleQuickReply(reply: QuickReply) {
    if (isLoading) return;
    if (reply.action) handleAction(reply.action, reply.label);
  }

  const quickReplies = getQuickReplies(flow, locale, settings);

  const placeholderKey: MessageKey =
    flow.name === "calc-area"
      ? "inputPlaceholderArea"
      : flow.name === "calc-coats"
        ? "inputPlaceholderCoats"
        : flow.name === "calc-coverage"
          ? "inputPlaceholderCoverage"
          : "inputPlaceholder";
  const placeholder = t(locale, placeholderKey);

  return (
    <>
      {!isOpen ? (
        <button
          ref={launcherRef}
          type="button"
          onClick={openChat}
          aria-label={t(locale, "openLabel")}
          lang={locale === "ta" ? "ta-IN" : "en-IN"}
          className={cn(
            "jsd-chat fixed bottom-[4.75rem] right-3 z-[65] inline-flex h-14 w-14 items-center justify-center gap-2 rounded-full border-2 border-white/80 bg-gradient-to-br from-cobalt via-[#1266a6] to-navy px-0 text-white shadow-[0_18px_40px_-16px_rgba(11,42,69,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_46px_-18px_rgba(11,42,69,0.8)] sm:bottom-6 sm:right-6 sm:w-auto sm:justify-start sm:px-5",
            locale === "ta" && "jsd-chat-ta",
          )}
        >
          <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
            <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
            <span
              className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0e5a96] bg-emerald-400"
              aria-hidden="true"
            />
          </span>
          <span className="hidden text-[12px] font-extrabold tracking-[0.01em] sm:inline">
            {t(locale, "launcherLabel")}
          </span>
        </button>
      ) : null}

      {isOpen ? (
        <section
          ref={panelRef}
          tabIndex={-1}
          role="dialog"
          aria-label={t(locale, "appName")}
          lang={locale === "ta" ? "ta-IN" : "en-IN"}
          className={cn(
            "jsd-chat jsd-chat-panel fixed bottom-[4.75rem] left-3 right-3 top-3 z-[70] flex flex-col overflow-hidden rounded-[1.5rem] border border-ink/10 bg-paper shadow-[0_30px_80px_-24px_rgba(7,28,47,0.65)] outline-none sm:bottom-6 sm:left-auto sm:right-6 sm:top-auto sm:h-[min(690px,calc(100dvh-3rem))] sm:w-[390px]",
            locale === "ta" && "jsd-chat-ta",
          )}
        >
          <header className="relative shrink-0 overflow-hidden bg-gradient-to-br from-[#081f34] via-[#0b2a45] to-[#0e5a96] text-white">
            <div
              aria-hidden="true"
              className="ed-pattern-grid pointer-events-none absolute inset-0 opacity-30"
            />
            <div
              aria-hidden="true"
              className="relative z-10 h-1"
              style={{
                background:
                  "linear-gradient(90deg,#0e5a96 0 22%,#2e8b8b 22% 42%,#f6b943 42% 62%,#e2725b 62% 82%,#7b4e8c 82% 100%)",
              }}
            />
            <div className="relative z-10 flex items-center gap-2.5 px-3.5 py-3">
              <span className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sun-300 to-sun-400 text-navy shadow-[0_8px_18px_-8px_rgba(246,185,67,0.8)]">
                <Palette className="h-[18px] w-[18px]" aria-hidden="true" />
                <span
                  className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0b2a45] bg-emerald-400"
                  aria-hidden="true"
                />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-[13.5px] font-extrabold leading-tight tracking-[-0.02em]">
                  {t(locale, "appName")}
                </p>
                <p className="mt-0.5 truncate text-[9.5px] font-semibold uppercase tracking-[0.12em] text-white/60">
                  {t(locale, "appSubtitle")}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={restartChat}
                  className={headerIconButton}
                  aria-label={t(locale, "restartLabel")}
                  title={t(locale, "restartLabel")}
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={minimizeChat}
                  className={headerIconButton}
                  aria-label={t(locale, "minimizeLabel")}
                  title={t(locale, "minimizeLabel")}
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={closeChat}
                  className={headerIconButton}
                  aria-label={t(locale, "closeLabel")}
                  title={t(locale, "closeLabel")}
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="relative z-10 flex items-center justify-between gap-3 border-t border-white/10 bg-white/[0.06] px-3.5 py-1.5">
              <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/55">
                {t(locale, "languageLabel")}
              </span>
              <div
                role="group"
                aria-label={t(locale, "languageLabel")}
                className="inline-flex rounded-full border border-white/15 bg-white/10 p-0.5"
              >
                {(["en", "ta"] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => updateLocale(code)}
                    aria-pressed={locale === code}
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[10px] font-bold transition-colors",
                      locale === code
                        ? "bg-white text-navy shadow-sm"
                        : "text-white/75 hover:text-white",
                    )}
                  >
                    {code === "en" ? t(locale, "langEnglish") : t(locale, "langTamil")}
                  </button>
                ))}
              </div>
            </div>
          </header>

          <div
            ref={bodyRef}
            role="log"
            aria-live="polite"
            aria-relevant="additions text"
            className="jsd-chat-scroll relative min-h-0 flex-1 space-y-3 overflow-y-auto bg-paper bg-[radial-gradient(rgba(16,37,54,0.05)_1px,transparent_1px)] bg-[length:20px_20px] px-3 py-4"
          >
            {messages.map((message) =>
              message.role === "user" ? (
                <UserMessageView key={message.id} text={message.text} />
              ) : (
                <BotMessageView
                  key={message.id}
                  content={message.content}
                  locale={locale}
                  settings={settings}
                  onAction={handleAction}
                />
              ),
            )}
            {isLoading ? (
              <div className="jsd-chat-msg flex items-start gap-2" role="status">
                <BotAvatar />
                <div className="inline-flex items-center gap-2 rounded-2xl rounded-tl-md border border-ink/8 bg-white px-3.5 py-2.5 text-[12px] font-medium text-ink-soft shadow-[0_10px_24px_-18px_rgba(11,42,69,0.45)]">
                  <span className="inline-flex items-center gap-1" aria-hidden="true">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cobalt" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cobalt [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cobalt [animation-delay:300ms]" />
                  </span>
                  {t(locale, "thinkingLabel")}
                </div>
              </div>
            ) : null}
          </div>

          <div className="shrink-0 border-t border-ink/10 bg-white/95 px-3 pb-2 pt-2.5 backdrop-blur">
            {quickReplies.length ? (
              <div
                role="group"
                aria-label={t(locale, "quickRepliesLabel")}
                className="jsd-chat-scroll mb-2 flex max-h-[136px] flex-wrap gap-1.5 overflow-y-auto pr-0.5"
              >
                {quickReplies.map((reply, index) => {
                  const pillClass =
                    "inline-flex items-center gap-1 rounded-full border border-cobalt/20 bg-white px-3 py-1.5 text-left text-[10.5px] font-bold leading-tight text-cobalt shadow-[0_6px_14px_-12px_rgba(11,42,69,0.5)] transition-all hover:-translate-y-0.5 hover:border-cobalt/45 hover:bg-cloud";
                  const key = `${reply.label}-${reply.action ?? reply.href ?? index}`;
                  if (reply.href) {
                    if (reply.href.startsWith("/")) {
                      return (
                        <Link key={key} href={reply.href} className={pillClass}>
                          {reply.label}
                        </Link>
                      );
                    }
                    return (
                      <a
                        key={key}
                        href={reply.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={pillClass}
                      >
                        {reply.label}
                      </a>
                    );
                  }
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleQuickReply(reply)}
                      className={pillClass}
                    >
                      {reply.label}
                    </button>
                  );
                })}
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <label htmlFor="jsd-chat-input" className="sr-only">
                {placeholder}
              </label>
              <input
                id="jsd-chat-input"
                type="text"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder={placeholder}
                maxLength={500}
                autoComplete="off"
                disabled={isLoading}
                className="h-10 min-w-0 flex-1 rounded-full border border-ink/12 bg-paper px-3.5 text-[12.5px] text-ink outline-none placeholder:text-ink-muted/70 focus:border-cobalt focus:ring-4 focus:ring-cobalt/10 disabled:opacity-60"
              />
              <button
                type="submit"
                aria-label={t(locale, "sendLabel")}
                disabled={!draft.trim() || isLoading}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cobalt text-white shadow-[0_12px_24px_-14px_rgba(14,90,150,0.9)] transition-all hover:bg-[#0a4a7d] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
            <p className="mt-1.5 text-center text-[9px] leading-relaxed text-ink-muted">
              {t(locale, "disclaimer")}
            </p>
          </div>
        </section>
      ) : null}
    </>
  );
}
