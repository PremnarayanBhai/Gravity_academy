type Props = {
  tone?: "light" | "dark";
  withTagline?: boolean;
  className?: string;
};

/** Gravity Academy wordmark, redrawn as scalable SVG from the academy's poster identity:
 *  large geometric G, GRAVITY lettering, ACADEMY beneath, curved orbital underline. */
export function Logo({ tone = "light", withTagline = false, className }: Props) {
  const main = tone === "light" ? "var(--color-brand)" : "var(--color-sun)";
  const sub = tone === "light" ? "var(--color-navy)" : "var(--color-sun)";
  const swoosh = tone === "light" ? "var(--color-gold)" : "#ffffff";
  const h = withTagline ? 82 : 66;
  return (
    <svg viewBox={`0 0 222 ${h}`} className={className} role="img" aria-label="Gravity Academy">
      <GMark color={main} dot="var(--color-gold)" />
      <text aria-hidden="true" x="51" y="31" fill={main} fontFamily="var(--font-display)" fontWeight="800" fontSize="26" textLength="160" lengthAdjust="spacingAndGlyphs">
        RAVITY
      </text>
      <text aria-hidden="true" x="53" y="50.5" fill={sub} fontFamily="var(--font-display)" fontWeight="800" fontSize="21" textLength="152" lengthAdjust="spacing">
        ACADEMY
      </text>
      <path d="M4 56 Q 112 70 218 52" fill="none" stroke={swoosh} strokeWidth="2.6" strokeLinecap="round" />
      {withTagline && (
        <text aria-hidden="true" x="111" y="80" textAnchor="middle" fill={tone === "light" ? "var(--color-muted)" : "rgb(255 255 255 / 0.8)"} fontFamily="var(--font-hand)" fontSize="15">
          The Future Begins Here
        </text>
      )}
    </svg>
  );
}

export function GMark({ color, dot }: { color: string; dot: string }) {
  return (
    <g>
      <path d="M38.6 13.6 A19 19 0 1 0 45 29 H31" fill="none" stroke={color} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="44" cy="9" r="3.6" fill={dot} />
    </g>
  );
}

/** Square monogram used for compact spaces (also mirrored in src/app/icon.svg). */
export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
      <rect width="56" height="56" rx="16" fill="var(--color-brand)" />
      <g transform="translate(3 2)">
        <GMark color="var(--color-sun)" dot="#ffffff" />
      </g>
    </svg>
  );
}
