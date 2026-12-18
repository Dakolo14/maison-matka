// Vector version of the official Maison Matka arch monogram.
// It inherits its colour from `color` (defaults to the brand gold).
const LEGS = [45, 100, 228, 355, 412];

export default function LogoMark({ className, title = "Maison Matka", ...props }) {
  return (
    <svg
      viewBox="25 18 410 318"
      className={className}
      role="img"
      aria-label={title}
      fill="none"
      stroke="currentColor"
      strokeWidth="9"
      strokeLinecap="round"
      {...props}
    >
      <path d="M45 306V180a91.5 91.5 0 0 1 183 0V306" />
      <path d="M228 180a92 92 0 0 1 184 0V306" />
      <path d="M100 306V155.5a127.5 127.5 0 0 1 255 0V306" />
      <g fill="currentColor" stroke="none">
        {LEGS.map((x) => (
          <path
            key={x}
            d={`M${x - 4.5} 296C${x - 4.5} 316 ${x - 9} 324 ${x - 17} 330H${x + 17}C${x + 9} 324 ${x + 4.5} 316 ${x + 4.5} 296Z`}
          />
        ))}
      </g>
    </svg>
  );
}
