'use client';

import React, { useEffect } from 'react';
import { getTranslations } from '@/lib/translations';

interface ThankYouModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  locale?: string;
}

export default function ThankYouModal({ 
  isOpen, 
  onClose, 
  title,
  message,
  locale = "en"
}: ThankYouModalProps) {
  const t = getTranslations(locale);
  
  // Use provided title/message or fallback to translations
  const modalTitle = title || t.messageSentSuccessfully;
  const modalMessage = message || t.messageSentSuccessfully;
  
  useEffect(() => {
    if (isOpen) {
      // Add backdrop and show modal
      document.body.classList.add('modal-open');
      
      // Add event listener for escape key
      const handleEscape = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          onClose();
        }
      };
      
      document.addEventListener('keydown', handleEscape);
      
      return () => {
        document.body.classList.remove('modal-open');
        document.removeEventListener('keydown', handleEscape);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      {/* Modal Backdrop */}
      <div 
        className="modal-backdrop fade show" 
        onClick={onClose}
        style={{ zIndex: 1040 }}
      ></div>
      
      {/* Modal */}
      <div 
        className="modal fade show d-block" 
        tabIndex={-1} 
        aria-labelledby="thankYouModalLabel" 
        aria-hidden="false"
        id="thankYouModal"
        style={{ zIndex: 1050 }}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body text-center py-5">
              <button 
                type="button" 
                className="btn-close" 
                onClick={onClose}
                aria-label="Close"
              ></button>
              
              <div className="success-icon mb-4">
                <i className="fas fa-check-circle text-success" style={{ fontSize: '4rem' }}></i>
              </div>
              
              <h4 className="mb-3 text-primary">{modalTitle}</h4>
              <p className="mb-4 text-muted">{modalMessage}</p>
              
              <button 
                type="button" 
                className="btn btn-primary px-4 py-2"
                onClick={onClose}
              >
                {t.continue}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}