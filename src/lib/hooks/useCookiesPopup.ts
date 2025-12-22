import { useState, useEffect } from 'react';
import { CookiesPopupContent } from '@/types/cookies-popup';
import { getPreviewToken } from '@/lib/preview-token';

const COOKIES_ACCEPTED_KEY = 'cookies_accepted';

export function useCookiesPopup(locale: string = 'en') {
  const [content, setContent] = useState<CookiesPopupContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        setLoading(true);
        const token = getPreviewToken();
        const response = await fetch(`https://stcproxy.nexacmstest.com/api/proxy/cookiespopup/content?lang=${locale}&token=${encodeURIComponent(token || '')}`, {
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'Origin': 'https://stcproxy.nexacmstest.com',
            'Authorization': 'Bearer STULDO>EFGTVMoHIbUpEGzyErTRTXiRTYOSCTYIOPGTYUID',
          },
        });
        
        if (response.ok) {
          const data = await response.json();
          setContent(data);
        } else {
          console.error('Failed to fetch cookies popup content');
          // Fallback content
          setContent({
            description: '<p>We use cookies to improve site performance, analyze usage, and enhance your browsing experience. By clicking Accept All, you consent to the use of cookies as described in our <a href="/en/privacy-policy">Cookies & Privacy Policy</a></p>',
            acceptButtonText: 'Accept All',
            cancelButtonText: 'Cancel'
          });
        }
      } catch (error) {
        console.error('Error fetching cookies popup content:', error);
        // Fallback content
        setContent({
          description: '<p>We use cookies to improve site performance, analyze usage, and enhance your browsing experience. By clicking Accept All, you consent to the use of cookies as described in our <a href="/en/privacy-policy">Cookies & Privacy Policy</a></p>',
          acceptButtonText: 'Accept All',
          cancelButtonText: 'Cancel'
        });
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, [locale]);

  useEffect(() => {
    // Check if cookies have been accepted
    const checkCookiesStatus = () => {
      const cookiesAccepted = localStorage.getItem(COOKIES_ACCEPTED_KEY);
      setShowPopup(cookiesAccepted !== 'true');
    };

    checkCookiesStatus();
  }, []);

  const handleAccept = () => {
    localStorage.setItem(COOKIES_ACCEPTED_KEY, 'true');
    setShowPopup(false);
  };

  const handleCancel = () => {
    setShowPopup(false);
  };

  return {
    content,
    loading,
    showPopup,
    handleAccept,
    handleCancel
  };
}
