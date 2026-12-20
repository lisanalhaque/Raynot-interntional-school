import { MessageCircle } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolInfo';
import { buildWhatsAppUrl } from '../../utils/formatters';
import './WhatsAppFloat.css';

export const WhatsAppFloat = () => {
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '919847012345';
  const href = buildWhatsAppUrl(whatsappNumber, SCHOOL_INFO.whatsappPrefill);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat on WhatsApp with Admissions"
    >
      <MessageCircle size={22} aria-hidden="true" />
      <span className="whatsapp-float__label">WhatsApp Enquiry</span>
    </a>
  );
};
