import React, { useState, useEffect } from 'react';
import './popup.css';

/**
 * Popup utility to replace alerts throughout the application
 * Usage: showPopup({ type: 'success', message: 'Operation successful!' })
 */

let popupInstance = null;

export const showPopup = (options) => {
  if (popupInstance) {
    popupInstance.show(options);
  }
};

// Convenience methods
export const showSuccess = (message, title = 'Success') => {
  showPopup({ type: 'success', title, message });
};

export const showError = (message, title = 'Error') => {
  showPopup({ type: 'error', title, message });
};

export const showWarning = (message, title = 'Warning') => {
  showPopup({ type: 'warning', title, message });
};

export const showInfo = (message, title = 'Info') => {
  showPopup({ type: 'info', title, message });
};

export const showConfirm = (message, title = 'Confirm', onConfirm, onCancel) => {
  showPopup({ 
    type: 'confirm', 
    title, 
    message,
    onConfirm: onConfirm || (() => {}),
    onCancel: onCancel || (() => {})
  });
};

// Popup Component
export const PopupProvider = ({ children }) => {
  const [popup, setPopup] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    popupInstance = {
      show: (options) => {
        setPopup(options);
        setIsVisible(true);
      },
      hide: () => {
        setIsVisible(false);
        setTimeout(() => setPopup(null), 300);
      }
    };
    return () => {
      popupInstance = null;
    };
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    if (popup?.onCancel) {
      popup.onCancel();
    }
    setTimeout(() => setPopup(null), 300);
  };

  const handleConfirm = () => {
    if (popup?.onConfirm) {
      popup.onConfirm();
    }
    setIsVisible(false);
    setTimeout(() => setPopup(null), 300);
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  if (!popup) return children;

  const getIcon = () => {
    switch (popup.type) {
      case 'success':
        return '✓';
      case 'error':
        return '✕';
      case 'warning':
        return '⚠';
      case 'info':
        return 'ℹ';
      case 'confirm':
        return '?';
      default:
        return 'ℹ';
    }
  };

  const isConfirm = popup.type === 'confirm';

  return (
    <>
      {children}
      <div 
        className={`popup-overlay ${isVisible ? 'visible' : ''}`}
        onClick={handleOverlayClick}
      >
        <div className={`popup-container popup-${popup.type} ${isVisible ? 'visible' : ''}`}>
          <div className="popup-icon-wrapper">
            <div className={`popup-icon popup-icon-${popup.type}`}>
              {getIcon()}
            </div>
          </div>
          {popup.title && (
            <h2 className="popup-title">{popup.title}</h2>
          )}
          <p className="popup-message">{popup.message}</p>
          <div className="popup-actions">
            {isConfirm ? (
              <>
                <button 
                  className="popup-btn popup-btn-cancel"
                  onClick={handleClose}
                >
                  Cancel
                </button>
                <button 
                  className="popup-btn popup-btn-confirm"
                  onClick={handleConfirm}
                >
                  Confirm
                </button>
              </>
            ) : (
              <button 
                className="popup-btn popup-btn-ok"
                onClick={handleClose}
              >
                OK
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

// Hook for React components
export const usePopup = () => {
  return {
    showPopup,
    showSuccess,
    showError,
    showWarning,
    showInfo,
    showConfirm
  };
};
