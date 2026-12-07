"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const menuLinks = [
  { label: "About us", href: "#philosophy" },
  { label: "Our courses", href: "#courses" },
  { label: "Japan pathways", href: "#pathways" },
  { label: "Why NipponBashi", href: "#method" },
  { label: "Class availability", href: "#schedule" },
  { label: "Contact us", href: "#contact" },
];

export function MobileMenu({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const menuRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const menu = menuRef.current;
    if (isOpen) {
      menu?.showModal();
      document.body.style.overflow = "hidden";
    } else {
      menu?.close();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 901px)");
    const handleDesktopChange = (event: MediaQueryListEvent) => {
      if (event.matches) onClose();
    };
    desktopQuery.addEventListener("change", handleDesktopChange);
    return () =>
      desktopQuery.removeEventListener("change", handleDesktopChange);
  }, [onClose]);

  return (
    <dialog
      ref={menuRef}
      className="mobile-menu"
      id="mobileMenu"
      aria-label="Main navigation"
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const focusable = menuRef.current?.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled])",
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="mobile-menu-shell">
        <div className="mobile-menu-topbar">
          <a href="#top" className="mobile-menu-brand" onClick={onClose}>
            <Image
              src="/white_logo.png"
              alt="NipponBashi Japanese Language Institute"
              width={181}
              height={87}
              priority
            />
          </a>
          <button
            className="mobile-close"
            type="button"
            aria-label="Close menu"
            autoFocus
            onClick={onClose}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
        <div className="mobile-menu-content">
          <div className="mobile-menu-heading">
            <span lang="ja">メニュー</span>
            <p>Explore NipponBashi</p>
          </div>
          <nav className="mobile-menu-nav" aria-label="Mobile navigation">
            {menuLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={onClose}>
                <strong>{link.label}</strong>
              </a>
            ))}
          </nav>
        </div>
        <div className="mobile-menu-footer">
          <p>Pandubazaar, Suryabinayak, Bhaktapur</p>
          <a href="#contact" className="mobile-menu-cta" onClick={onClose}>
            Make an enquiry
          </a>
        </div>
      </div>
    </dialog>
  );
}
