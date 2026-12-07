"use client";
import { useCallback, useState } from "react";
import { Header } from "@/components/Header";
import { MobileMenu } from "@/components/MobileMenu";
import { Hero } from "@/components/Hero";
import { Philosophy } from "@/components/Philosophy";
import { Courses } from "@/components/Courses";
import { Pathways } from "@/components/Pathways";
import { Pillars } from "@/components/Pillars";
import { Schedule } from "@/components/Schedule";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [topic, setTopic] = useState("General enquiry");
  const openMenu = useCallback(() => setIsMenuOpen(true), []);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);
  const enquire = useCallback((selectedTopic: string) => {
    setTopic(selectedTopic);
    document
      .getElementById("contact")
      ?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    document.getElementById("enquiry-name")?.focus({ preventScroll: true });
  }, []);
  return (
    <>
      <Header isMenuOpen={isMenuOpen} mobileMenuToggle={openMenu} />
      <MobileMenu isOpen={isMenuOpen} onClose={closeMenu} />
      <main id="main-content">
        <Hero />
        <Philosophy />
        <Courses onEnquire={enquire} />
        <Pathways onEnquire={enquire} />
        <Pillars />
        <Schedule onEnquire={enquire} />
        <Faq />
        <Contact topic={topic} onTopicChange={setTopic} />
      </main>
      <Footer />
    </>
  );
}
