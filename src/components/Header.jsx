import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { navItems, site } from "../data/site";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // O vidro do header só aparece depois que a página rola
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);
  const solid = scrolled || isOpen;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid ? "glass-bar" : ""}`}>
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#home" onClick={closeMenu} className="font-display text-lg font-semibold tracking-wider text-ink transition-colors hover:text-aqua sm:text-xl">
          {site.alias}
        </a>

        <ul className="hidden gap-1 md:flex">
          {navItems.slice(1).map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="rounded-full px-3 py-1.5 text-[15px] text-ink/80 transition-colors hover:bg-white/10 hover:text-ink">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="rounded-full p-2 text-xl text-ink transition-colors hover:bg-white/10 md:hidden"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {isOpen && (
        <ul id="mobile-menu" className="flex flex-col items-center gap-1 pb-5 pt-1 md:hidden">
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} onClick={closeMenu} className="block rounded-full px-5 py-2 text-lg text-ink/85 hover:bg-white/10 hover:text-ink">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

export default Header;
