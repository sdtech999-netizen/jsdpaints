import { cn } from "@/lib/utils";

/**
 * A vector paint bucket used for products that do not have a photographed
 * pack. It keeps the catalogue visually consistent without pretending that
 * a stock photo is a specific JSD product.
 */
export function ProductVisual({
  label,
  range,
  accent = "#1673B9",
  className,
  compact = false,
}: {
  label: string;
  range: string;
  accent?: string;
  className?: string;
  compact?: boolean;
}) {
  const code = label.match(/(Eco\s?\d|M\d|G\d)/)?.[0] ?? "";
  let clean = label
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/\s+[–-]\s+.*$/, "")
    .trim();
  if (/UV Ultra Cooling/i.test(label)) clean = `${code} UV Cooling`.trim();
  else if (/Damp Proof/i.test(clean)) clean = `${code} Damp Proof`.trim();

  const words = clean.split(/\s+/);
  let lineOne = "";
  let lineTwo = "";
  for (const word of words) {
    if (!lineTwo && `${lineOne} ${word}`.trim().length <= 18) {
      lineOne = `${lineOne} ${word}`.trim();
    } else if (`${lineTwo} ${word}`.trim().length <= 20) {
      lineTwo = `${lineTwo} ${word}`.trim();
    }
  }
  const labelSize = Math.max(lineOne.length, lineTwo.length) > 17 ? 13 : 16;

  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden bg-[#EEF3F8]",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-70"
        style={{
          background: `radial-gradient(70% 65% at 50% 35%, ${accent}22 0%, transparent 70%)`,
        }}
      />
      <svg
        viewBox="0 0 320 340"
        role="img"
        aria-label={`Illustration of a JSD ${range} paint bucket labelled ${label}`}
        className={cn(
          "relative z-10 h-[88%] w-[88%] drop-shadow-[0_24px_24px_rgba(38,54,72,0.18)]",
          compact && "h-[80%] w-[80%]",
        )}
      >
        <defs>
          <linearGradient id="pail" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#DEE7EF" />
            <stop offset="18%" stopColor="#FFFFFF" />
            <stop offset="82%" stopColor="#F7FAFC" />
            <stop offset="100%" stopColor="#CBD8E4" />
          </linearGradient>
          <linearGradient id="label" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={accent} />
            <stop offset="100%" stopColor="#0A304F" />
          </linearGradient>
          <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FBD98D" />
            <stop offset="100%" stopColor="#E9A62B" />
          </linearGradient>
        </defs>

        <path
          d="M82 96 C82 72 238 72 238 96"
          fill="none"
          stroke="#9FB2C4"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M56 92 C56 78 264 78 264 92 L252 288 C251 308 236 318 216 319 L104 319 C84 318 69 308 68 288 Z"
          fill="url(#pail)"
          stroke="#C3D1DE"
          strokeWidth="2"
        />
        <ellipse cx="160" cy="92" rx="104" ry="19" fill="#F9FBFD" stroke="#C3D1DE" strokeWidth="2" />
        <ellipse cx="160" cy="92" rx="86" ry="12" fill="#E8F0F7" />

        <path
          d="M74 150 L246 150 L239 289 C238 301 229 307 217 308 L103 308 C91 307 82 301 81 289 Z"
          fill="url(#label)"
        />

        <g fill="url(#gold)">
          <path d="M132 174l7 5.6 11-14.2 11.4 13.6 6.8-5.4-3.1 18.4h-30.2L132 174z" />
          <rect x="135" y="197" width="27" height="3.4" rx="1.7" />
        </g>

        <text
          x="160"
          y="222"
          textAnchor="middle"
          fontFamily="Segoe UI, Arial, sans-serif"
          fontSize="13"
          fontWeight="800"
          letterSpacing="2"
          fill="#FFFFFF"
        >
          JSD PAINTS
        </text>

        <text
          x="160"
          y="248"
          textAnchor="middle"
          fontFamily="Segoe UI, Arial, sans-serif"
          fontSize={labelSize}
          fontWeight="700"
          fill="#FFFFFF"
        >
          {lineOne}
        </text>
        <text
          x="160"
          y="268"
          textAnchor="middle"
          fontFamily="Segoe UI, Arial, sans-serif"
          fontSize={labelSize}
          fontWeight="700"
          fill="#FFFFFF"
        >
          {lineTwo}
        </text>
        <text
          x="160"
          y="286"
          textAnchor="middle"
          fontFamily="Segoe UI, Arial, sans-serif"
          fontSize="9.5"
          fontWeight="600"
          letterSpacing="2"
          fill="#F6B943"
        >
          {range.toUpperCase()}
        </text>

        <ellipse cx="160" cy="317" rx="92" ry="9" fill="#0A304F" opacity="0.12" />
      </svg>
    </div>
  );
}
