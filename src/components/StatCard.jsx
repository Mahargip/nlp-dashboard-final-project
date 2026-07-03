import React from 'react';

const StatCard = ({ title, value, unit = '', subtext, icon: Icon, variant = 'primary' }) => {
  return (
    <div className="glass-panel interactive stat-card">
      <div className="stat-card-main">
        <div className="stat-card-content">
          <span className="stat-card-title">{title}</span>
          <div className="stat-card-value-container">
            <span className={`stat-card-value text-gradient-${variant}`}>
              {value}
            </span>
            {unit && <span className="stat-card-unit">{unit}</span>}
          </div>
        </div>
        {Icon && (
          <div className={`stat-card-icon-container bg-${variant}-glow`}>
            <Icon size={24} className={`stat-card-icon text-${variant}`} />
          </div>
        )}
      </div>
      {subtext && <div className="stat-card-subtext">{subtext}</div>}
    </div>
  );
};

export default StatCard;
