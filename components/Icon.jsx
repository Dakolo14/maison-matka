import {
  ArrowLeft,
  ArrowUp,
  Bath,
  Bed,
  Check,
  CheckCircle,
  ChevronDown,
  MapPin,
  Maximize,
  Maximize2,
  Phone,
  Search,
  X,
} from "lucide-react";

// Maps the icon names used by the original site (Ionicons + Lucide)
// onto lucide-react components, so no icon CDN scripts are needed.
const ICONS = {
  "arrow-back-outline": ArrowLeft,
  "arrow-up-outline": ArrowUp,
  "bed-outline": Bed,
  "call-outline": Phone,
  "chevron-down-outline": ChevronDown,
  "close-outline": X,
  "location-outline": MapPin,
  "resize-outline": Maximize2,
  "water-outline": Bath,
  bath: Bath,
  bed: Bed,
  check: Check,
  "check-circle": CheckCircle,
  "chevron-down": ChevronDown,
  "map-pin": MapPin,
  maximize: Maximize,
  search: Search,
};

const BRANDS = {
  "logo-facebook":
    "M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14A28 28 0 0 0 14.64 2C11.93 2 10 3.66 10 6.7v2.8H7v4h3V22h4z",
  "logo-instagram":
    "M12 2.16c3.2 0 3.58 0 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s0 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58 0-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s0-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33 0 7.05.07 2.7.27.27 2.69.07 7.05 0 8.33 0 8.74 0 12s0 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 24 8.74 24 12 24s3.67 0 4.95-.07c4.35-.2 6.78-2.62 6.97-6.98.06-1.28.08-1.69.08-4.95s0-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67 0 15.26 0 12 0m0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32M12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8m6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88",
  "logo-linkedin":
    "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13M7.12 20.45H3.56V9h3.56zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.8 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0",
};

export default function Icon({ name, className = "", ...props }) {
  const cls = `ion ${className}`.trim();
  if (BRANDS[name]) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden="true" {...props}>
        <path d={BRANDS[name]} />
      </svg>
    );
  }
  const Cmp = ICONS[name];
  if (!Cmp) throw new Error(`Unknown icon: ${name}`);
  return <Cmp className={cls} aria-hidden="true" {...props} />;
}
