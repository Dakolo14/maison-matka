"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "./Icon";
import LogoMark from "./LogoMark";
import { nav, site } from "@/lib/site";

const isActive = (pathname, href) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("nav-active", open);
  }, [open]);

  const toggle = () => setOpen((v) => !v);

  return (
    <>
      <div className="topbar">
        <div className="container">
          <address className="topbar-item">
            <div className="icon">
              <Icon name="location-outline" />
            </div>
            <span className="span">Serving {site.serviceArea}</span>
          </address>
          <div className="topbar-item item-2"></div>
          <a href={site.phoneHref} className="topbar-item link">
            <div className="icon">
              <Icon name="call-outline" />
            </div>
            <span className="span">{site.phone}</span>
          </a>
        </div>
      </div>

      <header className={`header${scrolled ? " active" : ""}`}>
        <div className="container">
          <Link href="/" className="logo brand-lockup" aria-label={`${site.name} home`}>
            <LogoMark className="brand-mark" aria-hidden="true" />
            <span className="brand-words">
              <span className="brand-name">Maison Matka</span>
              <span className="brand-sub">Management</span>
            </span>
          </Link>

          <nav className={`navbar${open ? " active" : ""}`}>
            <button className="close-btn" aria-label="close menu" onClick={toggle}>
              <Icon name="close-outline" />
            </button>
            <ul className="navbar-list">
              {nav.map((item) => {
                const active =
                  (item.href && isActive(pathname, item.href)) ||
                  (item.children || []).some((c) => isActive(pathname, c.href));

                if (!item.children) {
                  return (
                    <li className="navbar-item" key={item.label}>
                      <Link
                        href={item.href}
                        className={`navbar-link hover-underline${active ? " active" : ""}`}
                      >
                        <div className="separator"></div>
                        <span className="span">{item.label}</span>
                      </Link>
                    </li>
                  );
                }

                const expanded = openDropdown === item.label;
                return (
                  <li className={`navbar-item dropdown-item${expanded ? " active" : ""}`} key={item.label}>
                    <Link
                      href={item.href || item.children[0].href}
                      className={`navbar-link dropdown-toggle${active ? " active" : ""}`}
                      aria-expanded={expanded}
                      onClick={(e) => {
                        // On mobile the parent item opens its submenu instead of navigating.
                        if (window.innerWidth < 1200) {
                          e.preventDefault();
                          setOpenDropdown(expanded ? null : item.label);
                        }
                      }}
                    >
                      <div className="separator"></div>
                      <div className={`dropdown-link${active ? " active" : ""}`}>
                        <span className="span">{item.label}</span>
                        <Icon name="chevron-down-outline" />
                      </div>
                    </Link>
                    <ul className="dropdown-menu">
                      {item.children.map((c) => (
                        <li className="dropdown-subitem" key={c.href}>
                          <Link
                            href={c.href}
                            className={`dropdown-sublink${pathname === c.href ? " active" : ""}`}
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
            <div className="text-center">
              <p className="headline-1 navbar-title">Our Locations</p>
              <address className="body-4">
                Calgary &amp; Red Deer, <br />
                Alberta, Canada
              </address>
              <div className="separator"></div>
              <p className="contact-label">Get in Touch</p>
              <a href={site.phoneHref} className="body-1 contact-number hover-underline">
                {site.phone}
              </a>
            </div>
          </nav>

          <button className="nav-open-btn" aria-label="open menu" onClick={toggle}>
            <span className="line line-1"></span>
            <span className="line line-2"></span>
            <span className="line line-3"></span>
          </button>

          <div className={`overlay${open ? " active" : ""}`} onClick={toggle}></div>
        </div>
      </header>
    </>
  );
}
