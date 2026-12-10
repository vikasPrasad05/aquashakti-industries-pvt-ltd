"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ConsultationOverlay from "./ConsultationOverlay";

interface NavDropdownItem {
  name: string;
  href: string;
}

interface NavItem {
  name: string;
  href: string;
  dropdown?: NavDropdownItem[];
  ctaLabel?: string;
  ctaHref?: string;
}

const navLinks: NavItem[] = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "About",
    href: "/about",
  },
  {
    name: "Manufacturing",
    href: "/manufacturing",
  },
  {
    name: "eCommerce",
    href: "/ecommerce",
    ctaLabel: "eCommerce",
    ctaHref: "/ecommerce",
    dropdown: [
      { name: "Activated Carbon", href: "/ecommerce/activated-carbon" },
      { name: "Cartridge Filters", href: "/ecommerce/cartridge-filters" },
      { name: "Pumps", href: "/ecommerce/pumps" },
      { name: "Filter Housings & Components", href: "/ecommerce/filter-housings-components" },
      { name: "Chemicals, Chemical Feeders & Parts", href: "/ecommerce/chemicals-feeders-parts" },
      { name: "RO Membranes", href: "/ecommerce/ro-membranes" },
      { name: "Ion Exchange Resins", href: "/ecommerce/ion-exchange-resins" },
      { name: "UV Systems & Lamps", href: "/ecommerce/uv-systems-lamps" },
    ],
  },
  {
    name: "News",
    href: "/blogs",
    ctaLabel: "Read All Blogs",
    ctaHref: "/blogs",
    dropdown: [
      { name: "Latest News & Blogs", href: "/blogs" },
      { name: "Request Free Consultation", href: "/contact" },
      { name: "Our Work", href: "/our-work" },
    ],
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen((prev) => {
      if (prev) setOpenDropdown(null);
      return !prev;
    });
  };

  const closeMenu = () => {
    setIsOpen(false);
    setOpenDropdown(null);
    setHoveredMenu(null);
  };

  const handleMenuEnter = (name: string) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setHoveredMenu(name);
  };

  const handleMenuLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredMenu(null);
    }, 160);
  };

  const handleLinkClick = (link: NavItem, e: React.MouseEvent) => {
    if (link.name === "Manufacturing" && link.dropdown) {
      e.preventDefault();
      if (typeof window !== "undefined" && window.innerWidth <= 960) {
        setOpenDropdown((prev) => (prev === link.name ? null : link.name));
      } else {
        setHoveredMenu((prev) => (prev === link.name ? null : link.name));
      }
      return;
    }

    if (link.dropdown && typeof window !== "undefined" && window.innerWidth <= 960) {
      e.preventDefault();
      setOpenDropdown((prev) => (prev === link.name ? null : link.name));
    } else {
      closeMenu();
    }
  };

  return (
    <header className={`aq-header ${isScrolled ? "is-scrolled" : ""}`}>
      <nav className="aq-header-container aq-navbar" aria-label="Main navigation">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          className="aq-brand"
          aria-label="Aqua Shakti Industries - Home"
          onClick={closeMenu}
        >
          <img
            src="/logo.png?v=25"
            alt="Aqua Shakti Industries Logo"
            className="aq-brand-logo"
            width={44}
            height={44}
            loading="eager"
          />
          <div className="aq-brand-text-wrap">
            <div className="aq-brand-wordmark">
              <span className="aq-word-aqua">Aqua</span>
              <span className="aq-word-tech">Shakti</span>
            </div>
            <span className="aq-brand-sub">INDUSTRIES PVT. LTD.</span>
          </div>
        </Link>

        {/* Right: Navigation Links + Contact Pill + Search Circle */}
        <div className="aq-nav-right">
          <ul className={`aq-nav-list ${isOpen ? "is-open" : ""}`} role="menubar">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.dropdown && link.dropdown.some((sub) => pathname === sub.href));
              const hasDropdown = !!link.dropdown;
              const isDropdownOpen = openDropdown === link.name;

              return (
                <li
                  key={link.name}
                  className={`aq-nav-item ${hasDropdown ? "has-dropdown" : ""} ${
                    hoveredMenu === link.name ? "is-hovered" : ""
                  }`}
                  role="none"
                  onMouseEnter={() => hasDropdown && handleMenuEnter(link.name)}
                  onMouseLeave={() => hasDropdown && handleMenuLeave()}
                >
                  <Link
                    href={link.href}
                    role="menuitem"
                    className={`aq-nav-link ${isActive ? "is-active" : ""}`}
                    onClick={(e) => handleLinkClick(link, e)}
                  >
                    <span>{link.name}</span>
                    {hasDropdown && (
                      <svg
                        className={`aq-chevron ${isDropdownOpen ? "is-open" : ""}`}
                        width="10"
                        height="6"
                        viewBox="0 0 10 6"
                        fill="none"
                        stroke="currentColor"
                      >
                        <path
                          d="M1 1L5 5L9 1"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </Link>

                  {hasDropdown && link.dropdown && (
                    <div className={`aq-megamenu ${isDropdownOpen ? "is-mobile-open" : ""}`}>
                      <ul className="aq-megamenu-grid">
                        {link.dropdown.map((sub) => (
                          <li key={sub.name}>
                            {sub.name === "Request Free Consultation" ? (
                              <button
                                type="button"
                                className="aq-megamenu-action-link"
                                onClick={() => {
                                  closeMenu();
                                  setConsultationOpen(true);
                                }}
                              >
                                {sub.name}
                              </button>
                            ) : (
                              <Link href={sub.href} onClick={closeMenu}>
                                {sub.name}
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}

            <li className="aq-nav-cta-mobile" role="none">
              <Link href="/contact" className="aq-nav-contact-pill" onClick={closeMenu}>
                Contact
              </Link>
            </li>
          </ul>

          <Link href="/contact" className="aq-nav-contact-pill aq-desktop-only">
            Contact
          </Link>

          <button
            type="button"
            className={`aq-hamburger ${isOpen ? "is-open" : ""}`}
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <ConsultationOverlay
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
      />
    </header>
  );
}
