import Image from "next/image";
import { Icon } from "./Icon";
export function Header({
  isMenuOpen,
  mobileMenuToggle,
}: {
  isMenuOpen: boolean;
  mobileMenuToggle: () => void;
}) {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className="topbar">
        <div className="wrap topbar-inner">
          <span>
            <Icon name="pin" /> Pandubazaar, Suryabinayak, Bhaktapur
          </span>
          <div>
            <a href="mailto:nipponbashi05@gmail.com">
              <Icon name="mail" />
              nipponbashi05@gmail.com
            </a>
            <a href="tel:+97715708096">
              <Icon name="phone" />
              01-5708096
            </a>
          </div>
        </div>
      </div>
      <header className="nav" id="mainNav">
        <div className="wrap nav-row">
          <a href="#top" className="brand" aria-label="NipponBashi home">
            <Image
              src="/logo.jpeg"
              alt="NipponBashi Japanese Language Institute"
              width={160}
              height={77}
              priority
              className="header-logo"
            />
          </a>
          <nav className="nav-links" aria-label="Main navigation">
            <a href="#philosophy">About us</a>
            <a href="#courses">Our courses</a>
            <a href="#pathways">Japan pathways</a>
            <a href="#method">Why NipponBashi</a>
            <a href="#contact">Contact</a>
          </nav>
          <a href="#contact" className="btn btn-primary nav-cta">
            Let’s talk Japan
          </a>
          <button
            className="burger"
            id="burgerBtn"
            aria-label="Open menu"
            aria-controls="mobileMenu"
            aria-expanded={isMenuOpen}
            onClick={mobileMenuToggle}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>
    </>
  );
}
