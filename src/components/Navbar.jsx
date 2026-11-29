import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Icon from "./Icon";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/notices", label: "Notices" },
  { to: "/programs", label: "Programs" },
  { to: "/contact", label: "Contact" },
];

function linkClass({ isActive }) {
  return `rounded-md px-3 py-2 text-base font-medium transition-colors ${
    isActive
      ? "bg-ink text-mint dark:bg-mint dark:text-ink-deep"
      : "text-ink hover:bg-sky/40 dark:text-cream dark:hover:bg-white/10"
  }`;
}

function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const themeButton = (
    <button
      type="button"
      onClick={onToggleTheme}
      aria-label="Switch between light and dark mode"
      className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-1.5 text-sm font-semibold text-ink transition-colors hover:bg-sky/40 dark:border-white/20 dark:text-cream dark:hover:bg-white/10"
    >
      <Icon name={theme === "light" ? "moon" : "sun"} className="h-4 w-4" />
      {theme === "light" ? "Dark" : "Light"}
    </button>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-ink-soft/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-2.5 font-display text-2xl text-ink dark:text-cream"
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink text-lg text-mint dark:bg-mint dark:text-ink-deep">
            Y
          </span>
          YSSE
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={linkClass}
            >
              {link.label}
            </NavLink>
          ))}
          <div className="ml-3">{themeButton}</div>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="rounded-md p-2 text-ink hover:bg-sky/40 md:hidden dark:text-cream dark:hover:bg-white/10"
        >
          <Icon name={menuOpen ? "x" : "menu"} className="h-6 w-6" />
        </button>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav
          className="border-t border-ink/10 md:hidden dark:border-white/10"
          aria-label="Mobile"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                onClick={closeMenu}
                className={linkClass}
              >
                {link.label}
              </NavLink>
            ))}
            <div className="pt-2">{themeButton}</div>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
