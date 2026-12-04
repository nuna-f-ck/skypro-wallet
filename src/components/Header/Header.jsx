import { useState } from "react";
import { NavLink, matchPath, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useIsMobile } from "../../hooks/useIsMobile";
import Logo from "../Logo/Logo";
import "./Header.css";

const NAV_ITEMS = [
  { to: "/", label: "Мои расходы" },
  { to: "/new-expense", label: "Новый расход", mobileOnly: true },
  { to: "/analytics", label: "Анализ расходов" },
];

function Header() {
  const { signOut } = useAuth();
  const isMobile = useIsMobile();
  const { pathname } = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const items = NAV_ITEMS.filter((item) => isMobile || !item.mobileOnly);
  const currentItem = NAV_ITEMS.find((item) => matchPath(item.to, pathname));
  const currentLabel = (currentItem ?? NAV_ITEMS[0]).label;

  const toggleMenu = () => setIsMenuOpen((isOpen) => !isOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="header">
      <div className="container header__inner">
        <Logo />
        <div className="header__menu">
          {isMobile && (
            <button
              className="header__toggle"
              type="button"
              aria-expanded={isMenuOpen}
              onClick={toggleMenu}
            >
              <span className="header__toggle-label">{currentLabel}</span>
              <span className="header__toggle-arrow" aria-hidden="true">
                ▾
              </span>
            </button>
          )}
          {(!isMobile || isMenuOpen) && (
            <nav className="header__nav">
              {items.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end
                  className="header__link"
                  onClick={closeMenu}
                >
                  {label}
                </NavLink>
              ))}
            </nav>
          )}
        </div>
        <button className="header__logout" type="button" onClick={signOut}>
          Выйти
        </button>
      </div>
    </header>
  );
}

export default Header;
