import { Car, LogIn, Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BUSINESS } from '../../data/business';
import { prefetchRoute } from '../../lib/prefetchRoutes';
import styles from './Header.module.css';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/buy', label: 'Buy a Car' },
  { to: '/sell', label: 'Sell Your Car' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact Us' },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const prefetch = () => prefetchRoute('/admin/login');
    const idle = window.requestIdleCallback?.(prefetch, { timeout: 4000 });
    const timer = idle === undefined ? window.setTimeout(prefetch, 2500) : undefined;
    return () => {
      if (idle !== undefined) window.cancelIdleCallback(idle);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, []);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <NavLink
          to="/"
          className={styles.brand}
          onClick={closeMenu}
          aria-label="Unity Auto Solutions"
        >
          <img
            className={styles.logo}
            src="/images/unity-logo.png"
            alt="Unity Auto Solutions"
            width={160}
            height={48}
            decoding="async"
          />
        </NavLink>

        <nav className={styles.nav} aria-label="Primary">
          <div className={styles.navLinks}>
            {LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `${styles.link} ${isActive ? styles.active : ''}`
                }
                end={link.to === '/'}
                onMouseEnter={() => prefetchRoute(link.to)}
                onFocus={() => prefetchRoute(link.to)}
              >
                {link.label}
              </NavLink>
            ))}
          </div>
          <Link
            className={styles.login}
            to="/admin/login"
            onMouseEnter={() => prefetchRoute('/admin/login')}
            onFocus={() => prefetchRoute('/admin/login')}
          >
            <LogIn size={13} aria-hidden />
            Login
          </Link>
          <Link
            className={styles.browse}
            to="/buy"
            onMouseEnter={() => prefetchRoute('/buy')}
            onFocus={() => prefetchRoute('/buy')}
          >
            <Car size={16} aria-hidden />
            Browse cars
          </Link>
          <a className={styles.cta} href={`tel:${BUSINESS.phoneTel}`}>
            <Phone size={16} aria-hidden="true" />
            {BUSINESS.phoneDisplay}
          </a>
        </nav>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open ? (
        <nav id="mobile-nav" className={styles.mobilePanel} aria-label="Mobile">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `${styles.link} ${isActive ? styles.active : ''}`
              }
              end={link.to === '/'}
              onClick={closeMenu}
            >
              {link.label}
            </NavLink>
          ))}
          <Link className={styles.login} to="/admin/login" onClick={closeMenu}>
            <LogIn size={14} aria-hidden />
            Login
          </Link>
          <Link className={styles.browse} to="/buy" onClick={closeMenu}>
            Browse cars
          </Link>
          <a className={styles.cta} href={`tel:${BUSINESS.phoneTel}`} onClick={closeMenu}>
            <Phone size={16} aria-hidden="true" />
            {BUSINESS.phoneDisplay}
          </a>
        </nav>
      ) : null}
    </header>
  );
}
