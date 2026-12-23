import React, { useState, useEffect } from 'react';

const STATUS_ITEMS = [
  {
    label: 'Soil moisture',
    detail: '41.2% in band',
  },
  {
    label: 'Sensors checked',
  },
  {
    label: 'Last decision 09:40, no watering',
  },
  {
    label: 'Offline: decisions continue',
  },
];

export const LiveTelemetryWidget: React.FC = () => {
  // Start on index 3 ("Offline: decisions continue") so initial load matches reference image
  const [activeStatusIndex, setActiveStatusIndex] = useState(3);

  useEffect(() => {
    const statusInterval = setInterval(() => {
      setActiveStatusIndex((prev) => (prev + 1) % STATUS_ITEMS.length);
    }, 3200);

    return () => {
      clearInterval(statusInterval);
    };
  }, []);

  return (
    <div className="hero-status-card">
      <div className="hero-status-card-header">
        <p className="dm-11 uppercase hero-status-card-title">
          SYNK CORE STATUS
        </p>
        <span className="dm-11 uppercase hero-simulated-tag">
          SIMULATED
        </span>
      </div>

      <ul className="hero-status-card-list">
        {STATUS_ITEMS.map((item, idx) => {
          const isActive = activeStatusIndex === idx;
          return (
            <li
              key={item.label}
              className={`hero-status-card-row ${
                isActive ? 'hero-status-card-row-active' : ''
              }`}
            >
              <span
                className={`hero-status-card-bullet ${
                  isActive ? 'hero-status-card-bullet-active' : ''
                }`}
              />
              <span className="hero-status-card-label">
                {item.label}
              </span>
              {item.detail && (
                <span className="dm-11 hero-status-card-detail">
                  {item.detail}
                </span>
              )}
            </li>
          );
        })}
      </ul>

      <div className="hero-status-card-footer">
        <span className="dm-11 hero-status-card-band-label">
          Target band: 35–46%
        </span>
        <span className="dm-16 hero-status-card-band-value">41.2%</span>
      </div>
      <div className="hero-status-card-progress-track">
        <div
          className="hero-status-card-progress-fill"
          style={{ width: '41.2%' }}
        />
      </div>
    </div>
  );
};

