import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import './Accordion.css';

export const Accordion = ({ items = [], defaultOpenId = '' }) => {
  const [openId, setOpenId] = useState(defaultOpenId || items[0]?.id || '');

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <div className="accordion">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const headingId = `accordion-btn-${item.id}`;
        const panelId = `accordion-panel-${item.id}`;

        return (
          <div className="accordion__item" key={item.id}>
            <h3 className="accordion__heading">
              <button
                type="button"
                id={headingId}
                className="accordion__trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
              >
                <span>{item.title}</span>
                <ChevronDown
                  size={18}
                  className={`accordion__icon ${isOpen ? 'accordion__icon--open' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={headingId}
              hidden={!isOpen}
              className="accordion__panel"
            >
              {typeof item.content === 'string' ? <p>{item.content}</p> : item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
};
