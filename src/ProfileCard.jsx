// src/ProfileCard.jsx
import React from 'react';

function ProfileCard() {
  const cardStyle = {
    border: '2px solid #e5e7eb',
    borderRadius: '12px',
    padding: '20px',
    backgroundColor: '#ffffff',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    width: '300px',
    textAlign: 'center',
  };

  const nameStyle = {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: '8px',
  };

  const infoStyle = {
    fontSize: '1rem',
    color: '#4b5563',
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div style={cardStyle}>
        <div style={nameStyle}>Surya</div>
        <div style={infoStyle}>Age: 24</div>
        <div style={infoStyle}>Location: Chennai, India</div>
      </div>
    </div>
  );
}

export default ProfileCard;
