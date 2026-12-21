// The NOOSH pomegranate: a fine gold circle, a crown whose centre rises to a
// soft Persian-arch point, and four seeds in the same diamond as the lantern's dots.
// "line" = gold outline (primary, for dark backgrounds). "filled" = plum with gold seeds.

type Props = { variant?: "line" | "filled"; size?: number; className?: string; title?: string };

const GOLD = "#D2A75A";
const PLUM = "#6B2C40";

export default function Pomegranate({ variant = "line", size = 28, className, title }: Props) {
  const filled = variant === "filled";
  const stroke = filled ? PLUM : GOLD;
  const fill = filled ? PLUM : "none";
  // At small sizes a hairline disappears, so the line gets bolder as the mark gets smaller.
  const sw = size < 36 ? 4.2 : 2.6;
  const seed = size < 36 ? 3.6 : 2.8;
  return (
    <svg className={className} width={size} height={size * 1.2} viewBox="0 0 100 120"
      role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      {/* crown: three points, the middle one a soft arch */}
      <path d="M39 40 L35.5 20 L44.5 28.5 C46 23 48 19 50 14 C52 19 54 23 55.5 28.5 L64.5 20 L61 40"
        fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" />
      {/* fruit */}
      <circle cx="50" cy="76" r="38" fill={fill} stroke={stroke} strokeWidth={sw} />
      {/* four seeds in a diamond */}
      <g fill={GOLD}>
        <circle cx="50" cy="68.5" r={seed} /><circle cx="42.5" cy="76" r={seed} />
        <circle cx="57.5" cy="76" r={seed} /><circle cx="50" cy="83.5" r={seed} />
      </g>
    </svg>
  );
}
