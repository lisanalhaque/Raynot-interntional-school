import { ChevronDown, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { MAIN_NAV_ITEMS, SEARCHABLE_PAGES } from '../../data/navigation';
import { useDebounce } from '../../hooks/useDebounce';
import './MobileNav.css';

export const MobileNav = ({ isOpen, onClose }) => {
  const [expanded, setExpanded] = useState('');
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 200);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredPages = debouncedQuery.trim()
    ? SEARCHABLE_PAGES.filter((item) =>
        item.title.toLowerCase().includes(debouncedQuery.trim().toLowerCase())
      ).slice(0, 6)
    : [];

  return (
    <div
      className="mobile-nav-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside
        id="mobile-navigation-drawer"
        className="mobile-nav"
        aria-label="Mobile navigation"
      >
        <div className="mobile-nav__header">
          <span className="mobile-nav__title">Menu</span>
          <button
            type="button"
            className="mobile-nav__close"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="mobile-nav__search">
          <label htmlFor="mobile-search-input" className="sr-only">
            Search pages
          </label>
          <input
            id="mobile-search-input"
            type="search"
            placeholder="Search pages..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="mobile-nav__search-input"
          />
          {filteredPages.length > 0 && (
            <ul className="mobile-nav__search-list">
              {filteredPages.map((page) => (
                <li key={page.path}>
                  <button
                    type="button"
                    className="mobile-nav__search-item"
                    onClick={() => {
                      setQuery('');
                      onClose();
                      navigate(page.path);
                    }}
                  >
                    {page.title}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Mobile menu links">
          <ul className="mobile-nav__list">
            {MAIN_NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isExpanded = expanded === item.label;

              if (!hasChildren) {
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className="mobile-nav__link"
                      onClick={onClose}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                );
              }

              return (
                <li key={item.to}>
                  <button
                    type="button"
                    className="mobile-nav__accordion-btn"
                    aria-expanded={isExpanded}
                    onClick={() => setExpanded(isExpanded ? '' : item.label)}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      size={16}
                      className={isExpanded ? 'mobile-nav__chevron--open' : ''}
                      aria-hidden="true"
                    />
                  </button>
                  {isExpanded && (
                    <ul className="mobile-nav__sublist">
                      {item.children.map((sub) => (
                        <li key={sub.to}>
                          <NavLink
                            to={sub.to}
                            className="mobile-nav__sublink"
                            onClick={onClose}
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
        </nav>

        <div className="mobile-nav__portals">
          <Link to="/admissions/online-form" className="mobile-nav__cta" onClick={onClose}>
            Online Admission
          </Link>
          <Link to="/pay-fees" className="mobile-nav__cta mobile-nav__cta--navy" onClick={onClose}>
            Pay Fees
          </Link>
          <div className="mobile-nav__logins">
            <Link to="/login/parent" onClick={onClose}>
              Parent
            </Link>
            <Link to="/login/student" onClick={onClose}>
              Student
            </Link>
            <Link to="/login/staff" onClick={onClose}>
              Staff
            </Link>
            <Link to="/login/admin" onClick={onClose}>
              Admin
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
};
