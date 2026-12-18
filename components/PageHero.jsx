import Link from "next/link";

// The banner with title and breadcrumb trail at the top of inner pages.
export default function PageHero({ title, subtitle, crumbs, image = "/images/hero-bg.jpg" }) {
  return (
    <div className="breadcrumbs" style={{ backgroundImage: `url('${image}')` }}>
      <div className="container content">
        <h2>{title}</h2>
        {subtitle && <p className="hero-subtitle-about">{subtitle}</p>}
        <ol>
          {crumbs.map((c, i) => (
            <li key={i}>{c.href ? <Link href={c.href}>{c.label}</Link> : c.label}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
