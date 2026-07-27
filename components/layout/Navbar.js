"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur-md">
      <Container>
        <nav className="flex h-16 items-center justify-between">
          <a href="#" className="text-lg font-bold tracking-tight">
            Guzmán Fajo
          </a>

          {/* Desktop Menu */}

          <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
            <li>
              <a href="#about">About</a>
            </li>

            <li>
              <a href="#skills">Skills</a>
            </li>

            <li>
              <a href="#projects">Projects</a>
            </li>

            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>

          {/* Mobile Button */}

          <button
            className="md:hidden text-3xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </nav>

        {isOpen && (
          <div className="md:hidden border-t border-zinc-200 py-6">
            <ul className="flex flex-col gap-6 text-center">
              <li>
                <a href="#about">About</a>
              </li>

              <li>
                <a href="#skills">Skills</a>
              </li>

              <li>
                <a href="#projects">Projects</a>
              </li>

              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        )}
      </Container>
    </header>
  );
}

export default Navbar;