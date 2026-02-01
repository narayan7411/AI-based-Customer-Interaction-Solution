import React from 'react';
import './Recommendations.css';

const Recommendations = ({ recommendations }) => {
  if (!recommendations || recommendations.length === 0) {
    return null;
  }

  return (
    <div className="recommendations">
      <div className="recommendations-header">
        <h3>💡 Recommended Programs for You</h3>
      </div>
      <div className="recommendations-list">
        {recommendations.map((program, index) => (
          <div key={index} className="recommendation-card">
            <div className="recommendation-header">
              <h4>{program.name}</h4>
              <span className="match-badge">
                {Math.round((program.matchScore / 10) * 100)}% Match
              </span>
            </div>
            <p className="recommendation-description">{program.description}</p>
            <div className="recommendation-details">
              <div className="detail-item">
                <span className="detail-label">Duration:</span>
                <span className="detail-value">{program.duration}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Frequency:</span>
                <span className="detail-value">{program.frequency}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Level:</span>
                <span className="detail-value">{program.level}</span>
              </div>
            </div>
            {program.features && program.features.length > 0 && (
              <div className="recommendation-features">
                <strong>Features:</strong>
                <ul>
                  {program.features.slice(0, 3).map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}
            {program.matchReasons && program.matchReasons.length > 0 && (
              <div className="match-reasons">
                {program.matchReasons.map((reason, idx) => (
                  <span key={idx} className="reason-tag">✓ {reason}</span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Recommendations;
