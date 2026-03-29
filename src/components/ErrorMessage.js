import React from 'react';
import './ErrorMessage.css';

function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-card" role="alert">
      <span className="error-icon">⚠️</span>
      <div className="error-content">
        <p className="error-title">Something went wrong</p>
        <p className="error-message">{message}</p>
      </div>
      {onRetry && (
        <button className="retry-btn" onClick={onRetry}>
          ↺ Retry
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
