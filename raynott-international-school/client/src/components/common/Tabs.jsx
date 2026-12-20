import { useState } from 'react';
import './Tabs.css';

export const Tabs = ({ items = [], initialId = '', onTabChange }) => {
  const [activeId, setActiveId] = useState(initialId || items[0]?.id || '');

  const currentId = items.some((item) => item.id === activeId) ? activeId : items[0]?.id || '';
  const activeTab = items.find((item) => item.id === currentId);

  const selectTab = (id) => {
    setActiveId(id);
    if (onTabChange) onTabChange(id);
  };

  return (
    <div className="tabs">
      <div className="tabs__list" role="tablist" aria-label="Content sections">
        {items.map((item) => {
          const isSelected = item.id === currentId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={isSelected}
              aria-controls={`tabpanel-${item.id}`}
              className={`tabs__tab ${isSelected ? 'tabs__tab--active' : ''}`}
              onClick={() => selectTab(item.id)}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {activeTab && (
        <div
          role="tabpanel"
          id={`tabpanel-${activeTab.id}`}
          aria-labelledby={`tab-${activeTab.id}`}
          className="tabs__panel"
        >
          {activeTab.content}
        </div>
      )}
    </div>
  );
};
