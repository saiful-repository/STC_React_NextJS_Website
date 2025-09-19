'use client';

import React from 'react';
import { useCookiesPopup } from '@/lib/hooks/useCookiesPopup';
import { sanitizeHTML } from '@/lib/sanitize';

interface CookiesPopupProps {
  locale: string;
}

export default function CookiesPopup({ locale }: CookiesPopupProps) {
  const { content, loading, showPopup, handleAccept, handleCancel } = useCookiesPopup(locale);

  if (loading || !showPopup || !content) {
    return null;
  }

  return (
    <div className="cookies-popup-overlay">
      <div className="cookies-popup">
        <div className="cookies-popup-content">
          <div 
            className="cookies-description"
            dangerouslySetInnerHTML={{ __html: sanitizeHTML(content.description) }}
          />
          <div className="cookies-buttons">
            <button 
              className="btn-cookies-accept"
              onClick={handleAccept}
            >
              {content.acceptButtonText}
            </button>
            <button 
              className="btn-cookies-cancel"
              onClick={handleCancel}
            >
              {content.cancelButtonText}
            </button>
          </div>
        </div>
      </div>
      
     
    </div>
  );
}
