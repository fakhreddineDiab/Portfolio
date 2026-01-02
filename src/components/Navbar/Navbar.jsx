import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import styles from "./Navbar.module.css";

const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`${styles.navbar} ${
        isScrolled ? styles.navbarScrolled : styles.navbarDefault
      }`}
    >
      <div className={styles.container}>
        <a className={styles.logo} href="#hero">
          <span className={styles.logoText}>
            <span className={styles.logoHighlight}>Fakhreddine Diab</span> Portfolio
          </span>
        </a>

        {/* Desktop Nav */}
        <div className={styles.desktopNav}>
          {navItems.map((item, key) => (
            <a key={key} href={item.href} className={styles.navLink}>
              {item.name}
            </a>
          ))}
        </div>

        {/* Mobile Nav Button */}
        <button
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className={styles.mobileMenuButton}
          aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        <div
          className={`${styles.mobileMenu} ${
            isMenuOpen ? styles.mobileMenuOpen : styles.mobileMenuClosed
          }`}
        >
          <div className={styles.mobileNavLinks}>
            {navItems.map((item, key) => (
              <a
                key={key}
                href={item.href}
                className={styles.navLink}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};