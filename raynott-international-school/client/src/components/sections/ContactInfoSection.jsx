import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import { Card } from '../common/Card';
import './ContactInfoSection.css';

const DEFAULT_MAP_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.0533!2d76.2673!3d9.9312!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwNTUnNTIuMyJOIDc2wrAxNicwMi4zIkU!5e0!3m2!1sen!2sin!4v1700000000000';

export const ContactInfoSection = ({ showMap = false }) => {
  const mapUrl = import.meta.env.VITE_MAP_EMBED_URL || DEFAULT_MAP_URL;

  return (
    <div className="contact-info">
      <div className="grid grid--2">
        <Card variant="accent">
          <h3>Campus Address</h3>
          <address className="contact-info__list">
            <p>
              <MapPin size={18} aria-hidden="true" />
              <span>
                {SCHOOL_INFO.address.line1}, {SCHOOL_INFO.address.city},{' '}
                {SCHOOL_INFO.address.state} – {SCHOOL_INFO.address.pinCode}
              </span>
            </p>
            <p>
              <Clock size={18} aria-hidden="true" />
              <span>{SCHOOL_INFO.workingHours}</span>
            </p>
          </address>
        </Card>

        <Card variant="accent">
          <h3>Direct Desks</h3>
          <div className="contact-info__list">
            <p>
              <Phone size={18} aria-hidden="true" />
              <span>
                Front Office:{' '}
                <a href={`tel:${SCHOOL_INFO.phone.replace(/\s+/g, '')}`}>{SCHOOL_INFO.phone}</a>
              </span>
            </p>
            <p>
              <Phone size={18} aria-hidden="true" />
              <span>
                Admissions:{' '}
                <a href={`tel:${SCHOOL_INFO.admissionsPhone.replace(/\s+/g, '')}`}>
                  {SCHOOL_INFO.admissionsPhone}
                </a>
              </span>
            </p>
            <p>
              <Mail size={18} aria-hidden="true" />
              <a href={`mailto:${SCHOOL_INFO.email}`}>{SCHOOL_INFO.email}</a>
            </p>
          </div>
        </Card>
      </div>

      {showMap && (
        <div className="contact-info__map-wrap">
          <iframe
            title="Raynott International School Campus Location Map"
            src={mapUrl}
            className="contact-info__map"
            loading="lazy"
            sandbox="allow-scripts allow-same-origin"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      )}
    </div>
  );
};
