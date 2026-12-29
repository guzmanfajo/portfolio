"use client";

import { useEffect, useState } from "react";
import Container from "@/components/ui/Container";
import ScrollIndicator from "@/components/ui/ScrollIndicator";

const navLinks = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Contact", href: "#contact", id: "contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = navLinks
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    const updateActiveSection = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      const isAtBottom =
        windowHeight + scrollPosition >= documentHeight - 2;

      if (isAtBottom) {
        setActiveSection("contact");
        return;
      }

      const activationPoint = windowHeight * 0.35;

      let currentSection = "home";

      sections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop <= activationPoint) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  // Determine the next section
  const currentIndex = navLinks.findIndex(
    (link) => link.id === activeSection
  );

  const nextSection = navLinks[currentIndex + 1];

  const getLinkClasses = (id) => `
    transition-colors
    duration-300
    ${
      activeSection === id
        ? "text-zinc-900 font-semibold"
        : "text-zinc-600 hover:text-zinc-900"
    }
  `;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur-md">
        <Container>
          <nav className="flex h-16 items-center justify-between">
            <a
              href="#home"
              className="text-lg font-bold tracking-tight"
              onClick={() => setIsOpen(false)}
            >
              Guzmán Fajo
            </a>

            {/* Desktop Menu */}

            <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    aria-current={
                      activeSection === link.id ? "location" : undefined
                    }
                    className={getLinkClasses(link.id)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Mobile Button */}

            <button
              type="button"
              className="md:hidden text-3xl"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? "✕" : "☰"}
            </button>
          </nav>

          {/* Mobile Menu */}

          {isOpen && (
            <div className="md:hidden border-t border-zinc-200 py-6">
              <ul className="flex flex-col gap-6 text-center text-sm font-medium">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      aria-current={
                        activeSection === link.id ? "location" : undefined
                      }
                      className={getLinkClasses(link.id)}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </header>

      {/* Next Section Indicator */}

      {nextSection && (
        <ScrollIndicator href={nextSection.href} />
      )}
    </>
  );
}

export default Navbar;