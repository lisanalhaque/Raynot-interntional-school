import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import { CrestLogo } from '../common/CrestLogo';
import './Footer.css';

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <div className="site-footer__logo-row">
            <CrestLogo size="md" />
            <div>
              <h2 className="site-footer__name">{SCHOOL_INFO.name}</h2>
              <p className="site-footer__tagline">{SCHOOL_INFO.tagline}</p>
            </div>
          </div>
          <p className="site-footer__summary">
            {SCHOOL_INFO.affiliation}. Dedicated to academic distinction, ethical character, and
            holistic growth from Nursery to Grade 12.
          </p>
        </div>

        <div>
          <h3 className="site-footer__heading">Explore</h3>
          <ul className="site-footer__links">
            <li>
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <Link to="/academics">Academics</Link>
            </li>
            <li>
              <Link to="/infrastructure">Infrastructure</Link>
            </li>
            <li>
              <Link to="/facilities">Facilities</Link>
            </li>
            <li>
              <Link to="/gallery">School Gallery</Link>
            </li>
            <li>
              <Link to="/news">News & Updates</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="site-footer__heading">Admissions & Portals</h3>
          <ul className="site-footer__links">
            <li>
              <Link to="/admissions">Admissions Overview</Link>
            </li>
            <li>
              <Link to="/admissions/online-form">Online Admission Form</Link>
            </li>
            <li>
              <Link to="/admissions/status">Track Application Status</Link>
            </li>
            <li>
              <Link to="/pay-fees">Pay Fees</Link>
            </li>
            <li>
              <Link to="/parent-corner">Parent Corner</Link>
            </li>
            <li>
              <Link to="/student-corner">Student Corner</Link>
            </li>
            <li>
              <Link to="/careers">Careers</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="site-footer__heading">Campus Contact</h3>
          <address className="site-footer__address">
            <p>
              <MapPin size={16} aria-hidden="true" />
              <span>
                {SCHOOL_INFO.address.line1}, {SCHOOL_INFO.address.city},{' '}
                {SCHOOL_INFO.address.state} – {SCHOOL_INFO.address.pinCode}
              </span>
            </p>
            <p>
              <Phone size={16} aria-hidden="true" />
              <a href={`tel:${SCHOOL_INFO.phone.replace(/\s+/g, '')}`}>{SCHOOL_INFO.phone}</a>
            </p>
            <p>
              <Mail size={16} aria-hidden="true" />
              <a href={`mailto:${SCHOOL_INFO.email}`}>{SCHOOL_INFO.email}</a>
            </p>
            <p>
              <Clock size={16} aria-hidden="true" />
              <span>{SCHOOL_INFO.workingHours}</span>
            </p>
          </address>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="container site-footer__bottom-inner">
          <p>
            &copy; {year} {SCHOOL_INFO.name}. All rights reserved.
          </p>
          <div className="site-footer__portals">
            <Link to="/login/parent">Parent Login</Link>
            <Link to="/login/student">Student Login</Link>
            <Link to="/login/staff">Staff Login</Link>
            <Link to="/login/admin">Admin Login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
