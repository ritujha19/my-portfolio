import { useState } from "react";
import { NavLink } from "react-router-dom";
import { IconMenu2, IconMoon, IconSun, IconX } from "@tabler/icons-react";

const Header = ({ darkMode, toggleDarkMode }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { label: "Home", to: "/" },
    { label: "About", to: "/About" },
    { label: "Projects", to: "/Projects" },
    { label: "Contact", to: "/Contact" },
  ];

  const navLinkStyles = ({ isActive }) =>
    `block rounded-2xl px-4 py-2 transition-colors duration-150 ${
      isActive
        ? darkMode
          ? "bg-white text-black"
          : "bg-black text-white"
        : darkMode
          ? "hover:bg-white/15"
          : "hover:bg-black/10"
    }`;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b px-3 py-2 backdrop-blur-xl transition-colors md:border-transparent md:bg-transparent md:px-4 md:py-3 md:shadow-none md:backdrop-blur-none ${
          darkMode
            ? "border-white/10 bg-neutral-950/45 text-white"
            : "border-neutral-200/70 bg-white/55 text-gray-900"
        }`}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3">
          <NavLink to="/" aria-label="Ritu Jha home" onClick={() => setMenuOpen(false)}>
            <img
              src="/RJ.png"
              alt=""
              className="h-9 w-9 rounded-full object-cover sm:h-10 sm:w-10 md:h-12 md:w-12"
            />
          </NavLink>

          <nav
            aria-label="Main navigation"
            className={`hidden items-center gap-1 rounded-full border text-base backdrop-blur-md shadow-lg md:flex lg:gap-2 lg:text-lg ${
              darkMode
                ? "border-gray-700 bg-black/30 text-white"
                : "border-gray-300 bg-white/70 text-gray-800"
            }`}
          >
            {links.map(({ label, to }) => (
              <NavLink key={to} to={to} className={navLinkStyles}>
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors md:h-10 md:w-10 ${
                darkMode
                  ? "bg-white text-black hover:bg-gray-300"
                  : "bg-black text-white hover:bg-gray-700"
              }`}
            >
              {darkMode ? <IconSun size={18} /> : <IconMoon size={18} />}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md md:hidden ${
                darkMode
                  ? "border-gray-700 bg-black/50 text-white"
                  : "border-gray-300 bg-white/80 text-gray-900"
              }`}
            >
              {menuOpen ? <IconX size={22} /> : <IconMenu2 size={22} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 h-full w-full bg-black/50"
          />
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className={`absolute right-0 top-0 flex h-full w-[min(18rem,82vw)] flex-col gap-2 border-l px-5 pb-8 pt-16 shadow-2xl backdrop-blur-xl ${
              darkMode
                ? "border-white/15 bg-neutral-950/65 text-white"
                : "border-neutral-200/70 bg-white/70 text-neutral-900"
            }`}
          >
            {links.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setMenuOpen(false)}
                className={navLinkStyles}
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </>
  );
};

export default Header;
