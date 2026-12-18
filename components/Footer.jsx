import Link from "next/link";
import Icon from "./Icon";
import LogoMark from "./LogoMark";
import { site } from "@/lib/site";

const columns = [
  {
    title: "Quicklinks",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Properties", href: "/properties" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Story", href: "/story" },
      { label: "Careers", href: "/careers" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Properties",
    links: [
      { label: "For Investors", href: "/properties/investors" },
      { label: "For Rent", href: "/properties/rent" },
      { label: "Listings", href: "/listings" },
    ],
  },
];

export default function Footer() {
  const socials = [
    ["facebook", "Facebook", site.social.facebook],
    ["instagram", "Instagram", site.social.instagram],
    ["linkedin", "LinkedIn", site.social.linkedin],
  ].filter(([, , href]) => href);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          {columns.map((col) => (
            <div className="footer-brand" key={col.title}>
              <h3>{col.title}</h3>
              <ul className="footer-list">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="footer-link">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer-brand">
            <h3>Contact</h3>
            <ul className="footer-list">
              <li>
                <a href={site.phoneHref} className="footer-link">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="footer-link">
                  {site.email}
                </a>
              </li>
              <li>
                <span className="footer-link">Calgary, AB</span>
              </li>
              <li>
                <span className="footer-link">Red Deer, AB</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <Link href="/" className="footer-logo" aria-label={`${site.name} home`}>
            <LogoMark className="footer-mark" aria-hidden="true" />
            <span className="footer-logo-text">Maison Matka</span>
          </Link>

          <p className="copyright">
            {site.shortName} © {new Date().getFullYear()}. All rights reserved.
          </p>

          {socials.length > 0 && (
            <div className="social-links">
              {socials.map(([key, label, href]) => (
                <a
                  key={key}
                  href={href}
                  className="social-link"
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name={`logo-${key}`} />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
