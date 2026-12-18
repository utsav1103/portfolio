"use client";
import { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { FileText, Menu, Sun, Moon, X } from "lucide-react";
import Lenis from "lenis";
import { Logo } from "./icons";
const sections = ["Home", "Work", "About", "Contact"];
export function Navigation() {
  const { resolvedTheme, setTheme } = useTheme();
  const [ready, setReady] = useState(false);
  const [open, toggle] = useState(false);
  const [active, select] = useState("Home");
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const light = ready && resolvedTheme === "light";
  useEffect(() => {
    setReady(true);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let scroll: Lenis | undefined;
    function setup() {
      scroll?.destroy();
      if (!reduced.matches)
        scroll = new Lenis({
          autoRaf: true,
          anchors: { duration: 0.95 },
          lerp: 0.13,
          prevent: (node) =>
            node.hasAttribute("data-lenis-prevent") ||
            document.body.hasAttribute("data-scroll-locked"),
        });
    }
    setup();
    const rows = sections.map((name) =>
      document.getElementById(name.toLowerCase())!,
    );
    function mark() {
      const visible = rows.filter(
        (el) => el.getBoundingClientRect().top < innerHeight * 0.38,
      ).length;
      const bottom =
        scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
      select(bottom ? "Contact" : sections[Math.max(visible - 1, 0)]);
    }
    const away = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) toggle(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (
        e.key === "Escape" &&
        menu.current?.getAttribute("aria-expanded") === "true"
      ) {
        toggle(false);
        menu.current.focus();
      }
    };
    mark();
    reduced.addEventListener("change", setup);
    window.addEventListener("scroll", mark, { passive: true });
    window.addEventListener("resize", mark);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", escape);
    document.addEventListener("focusin", away);
    return () => {
      scroll?.destroy();
      reduced.removeEventListener("change", setup);
      window.removeEventListener("scroll", mark);
      window.removeEventListener("resize", mark);
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("focusin", away);
    };
  }, []);
  const hint = light ? "Switch to dark theme" : "Switch to light theme";
  return (
    <header ref={header}>
      <div
        className="wrap bar"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) toggle(false);
        }}
      >
        <Logo />
        <nav aria-label="Main" id="nav" className={open ? "open" : ""}>
          {sections.map((name) => (
            <a
              key={name}
              href={"#" + name.toLowerCase()}
              className={name === active ? "current" : ""}
              aria-current={name === active ? "location" : undefined}
            >
              {name}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button
            id="theme"
            aria-label={hint}
            title={hint}
            onClick={() => setTheme(light ? "dark" : "light")}
          >
            {light ? <Moon /> : <Sun />}
          </button>
          <a href="/resume/" className="resume">
            <FileText />
            Résumé
          </a>
          <button
            ref={menu}
            id="menu"
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
