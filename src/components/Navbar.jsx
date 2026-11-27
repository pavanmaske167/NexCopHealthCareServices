import React, { useState, useEffect } from 'react';
import { Menu, X, PhoneCall, ShieldCheck } from 'lucide-react';
import { NexCopLogo } from './NexCopLogo';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#hospital-duty', label: 'Hospital Duty' },
  { href: '#enroll-doctor', label: 'Join as Doctor' },
  { href: '#sectors', label: 'Sectors' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ onRequestClick, onOpenAdmin }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#top" className="navbar-brand-pill" aria-label="NexCop Healthcare Services Home">
          <NexCopLogo variant="horizontal" size="sm" />
        </a>

        <nav className="navbar-links" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <button type="button" className="btn btn-sm admin-nav-pill" onClick={onOpenAdmin}>
            <ShieldCheck size={15} />
            Admin Console
          </button>
          <button type="button" className="btn btn-teal btn-sm btn-3d" onClick={onRequestClick}>
            <PhoneCall size={15} />
            Request Doctor
          </button>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer">
          <div className="container mobile-drawer-inner">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="mobile-nav-link"
                onClick={handleLinkClick}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              className="btn btn-outline-light mobile-cta"
              onClick={() => {
                setMobileOpen(false);
                onOpenAdmin();
              }}
            >
              <ShieldCheck size={16} />
              Central Admin Console
            </button>
            <button
              type="button"
              className="btn btn-teal mobile-cta"
              onClick={() => {
                setMobileOpen(false);
                onRequestClick();
              }}
            >
              <PhoneCall size={16} />
              Request Staffing / Care
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
