export default function Seal({ size = 220, animate = true, label = "VERIFIED", className = "" }) {
  return (
    <svg
      className={`seal-svg ${animate ? "seal-svg--animate" : ""} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Verification seal"
    >
      <circle cx="110" cy="110" r="104" stroke="var(--gold)" strokeWidth="1.5" strokeDasharray="2 5" />
      <circle cx="110" cy="110" r="90" stroke="var(--gold)" strokeWidth="1.5" />
      <circle cx="110" cy="110" r="82" stroke="var(--gold)" strokeWidth="1" opacity="0.5" />

      <path id="sealTextPath" d="M 110,28 A 82,82 0 1 1 109.9,28" fill="none" />
      <text fontFamily="var(--font-mono)" fontSize="10.5" letterSpacing="3" fill="var(--gold)">
        <textPath href="#sealTextPath" startOffset="2%">
          {label} • MYSDOM · BACKGROUND VERIFIED · {label} •
        </textPath>
      </text>

      <circle cx="110" cy="110" r="56" fill="var(--ink)" />
      <path
        className="seal-check"
        d="M84 112 L102 130 L138 90"
        stroke="var(--gold-soft)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
