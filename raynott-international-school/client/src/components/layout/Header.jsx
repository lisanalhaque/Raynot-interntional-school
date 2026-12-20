import { ChevronDown, Globe, Menu, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { MAIN_NAV_ITEMS, SEARCHABLE_PAGES } from '../../data/navigation';
import { LANGUAGE_LABELS, SCHOOL_INFO } from '../../data/schoolInfo';
import { useAuth } from '../../hooks/useAuth';
import { useDebounce } from '../../hooks/useDebounce';
import { CrestLogo } from '../common/CrestLogo';
import { MobileNav } from './MobileNav';
import './Header.css';

export const Header = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [language, setLanguage] = useState('en');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showStickyBrand, setShowStickyBrand] = useState(false);

  const debouncedQuery = useDebounce(searchQuery, 200);
  const headerRef = useRef(null);

  const searchResults = useMemo(() => {
    const term = debouncedQuery.trim().toLowerCase();
    if (!term) return [];
    return SEARCHABLE_PAGES.filter(
      (item) =>
        item.title.toLowerCase().includes(term) || item.keywords.toLowerCase().includes(term)
    ).slice(0, 7);
  }, [debouncedQuery]);

  useEffect(() => {
    setOpenDropdown('');
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpenDropdown('');
        setSearchOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setOpenDropdown('');
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    const node = headerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setShowStickyBrand(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
      },
      { threshold: 0 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const activeLang = LANGUAGE_LABELS[language] || LANGUAGE_LABELS.en;

  const handleSelectSearch = (path) => {
    setSearchQuery('');
    setSearchOpen(false);
    navigate(path);
  };

  return (
    <>
      {showStickyBrand && (
        <div className="sticky-brand-bar">
          <div className="container sticky-brand-bar__inner">
            <Link to="/" className="brand" aria-label="Raynott International School Home">
              <CrestLogo size="sm" />
              <span className="brand__text">
                <span className="brand__name">{SCHOOL_INFO.name}</span>
                <span className="brand__tagline">{SCHOOL_INFO.tagline}</span>
              </span>
            </Link>
          </div>
        </div>
      )}

      <header className="site-header" ref={headerRef}>
      <div className="utility-bar">
        <div className="container utility-bar__inner">
          <p className="utility-bar__banner">{activeLang.banner}</p>

          <div className="utility-bar__actions">
            <div className="utility-bar__lang">
              <Globe size={14} aria-hidden="true" />
              <label htmlFor="site-language" className="sr-only">
                Select language
              </label>
              <select
                id="site-language"
                className="utility-bar__select"
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
              >
                <option value="en">English</option>
                <option value="ml">Malayalam</option>
                <option value="hi">Hindi</option>
              </select>
            </div>

            <div className="utility-bar__links">
              {isAuthenticated ? (
                <>
                  {user?.role === 'admin' && <Link to="/admin/dashboard">Admin Dashboard</Link>}
                  {user?.role === 'staff' && <Link to="/staff-portal">Staff Portal</Link>}
                  {user?.role === 'parent' && <Link to="/parent-corner">My Parent Portal</Link>}
                  {user?.role === 'student' && <Link to="/student-corner">My Student Portal</Link>}
                  <button type="button" className="utility-bar__logout" onClick={logout}>
                    Sign Out ({user?.role})
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login/parent">Parent Login</Link>
                  <Link to="/login/student">Student Login</Link>
                  <Link to="/login/staff">Staff Login</Link>
                  <Link to="/login/admin">Admin Login</Link>
                </>
              )}
            </div>

            <div className="utility-bar__cta-group">
              <Link to="/admissions" className="utility-pill utility-pill--outline">
                Admission Open
              </Link>
              <Link to="/admissions/online-form" className="utility-pill utility-pill--accent">
                Online Admission
              </Link>
              <Link to="/pay-fees" className="utility-pill utility-pill--navy">
                Pay Fees
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="main-header">
        <div className="container main-header__inner">
          <Link to="/" className="brand" aria-label="Raynott International School Home">
            <CrestLogo size="md" />
            <span className="brand__text">
              <span className="brand__name">{SCHOOL_INFO.name}</span>
              <span className="brand__tagline">{SCHOOL_INFO.tagline}</span>
            </span>
          </Link>

          <div className="main-header__right">
            <div className="site-search">
              <label htmlFor="site-search-input" className="sr-only">
                Search school pages
              </label>
              <div className="site-search__box">
                <Search size={16} className="site-search__icon" aria-hidden="true" />
                <input
                  id="site-search-input"
                  type="search"
                  className="site-search__input"
                  placeholder="Search pages, admissions..."
                  value={searchQuery}
                  onFocus={() => setSearchOpen(true)}
                  onChange={(event) => {
                    setSearchQuery(event.target.value);
                    setSearchOpen(true);
                  }}
                  aria-expanded={searchOpen && Boolean(debouncedQuery.trim())}
                  aria-controls="site-search-results"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="site-search__clear"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                  >
                    <X size={14} aria-hidden="true" />
                  </button>
                )}
              </div>

              {searchOpen && debouncedQuery.trim() && (
                <div id="site-search-results" className="site-search__dropdown" role="region" aria-label="Search results">
                  {searchResults.length > 0 ? (
                    <ul>
                      {searchResults.map((item) => (
                        <li key={item.path}>
                          <button
                            type="button"
                            className="site-search__result-btn"
                            onClick={() => handleSelectSearch(item.path)}
                          >
                            {item.title}
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="site-search__empty">No matching pages found.</p>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              className="hamburger-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
            >
              <Menu size={22} aria-hidden="true" />
            </button>
          </div>
        </div>

        <nav className="desktop-nav" aria-label="Main navigation">
          <div className="container">
            <ul className="desktop-nav__list">
              {MAIN_NAV_ITEMS.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const isOpen = openDropdown === item.label;

                if (!hasChildren) {
                  return (
                    <li key={item.to} className="desktop-nav__item">
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        className={({ isActive }) =>
                          `desktop-nav__link ${isActive ? 'desktop-nav__link--active' : ''}`
                        }
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  );
                }

                return (
                  <li
                    key={item.to}
                    className="desktop-nav__item desktop-nav__item--dropdown"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown('')}
                  >
                    <div className="desktop-nav__dropdown-trigger">
                      <NavLink
                        to={item.to}
                        className={({ isActive }) =>
                          `desktop-nav__link ${isActive ? 'desktop-nav__link--active' : ''}`
                        }
                      >
                        {item.label}
                      </NavLink>
                      <button
                        type="button"
                        className="desktop-nav__chevron-btn"
                        aria-label={`Toggle ${item.label} submenu`}
                        aria-haspopup="true"
                        aria-expanded={isOpen}
                        onClick={() => setOpenDropdown(isOpen ? '' : item.label)}
                      >
                        <ChevronDown size={14} aria-hidden="true" />
                      </button>
                    </div>

                    {isOpen && (
                      <ul className="desktop-nav__submenu">
                        {item.children.map((sub) => (
                          <li key={sub.to}>
                            <NavLink
                              to={sub.to}
                              end
                              className={({ isActive }) =>
                                `desktop-nav__sublink ${
                                  isActive ? 'desktop-nav__sublink--active' : ''
                                }`
                              }
                            >
                              {sub.label}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      </div>

      <MobileNav isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      </header>
    </>
  );
};
