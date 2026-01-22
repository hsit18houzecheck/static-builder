"use client";
import { useEffect, useState } from "react";

export default function CookieYesOverlay() {
  const [showOverlay, setShowOverlay] = useState(false);

  useEffect(() => {
    // Check if CookieYes banner is visible
    const checkCookieBanner = () => {
      const cookieBanner = document.querySelector(".cky-consent-container");
      const cookieBarVisible = cookieBanner && 
        window.getComputedStyle(cookieBanner).display !== "none";
      
      setShowOverlay(!!cookieBarVisible);
    };

    // Initial check
    checkCookieBanner();

    // Set up a MutationObserver to watch for changes
    const observer = new MutationObserver(checkCookieBanner);
    
    // Observe the body for changes
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["style", "class"],
    });

    // Also check periodically as a fallback
    const interval = setInterval(checkCookieBanner, 500);

    return () => {
      observer.disconnect();
      clearInterval(interval);
    };
  }, []);

  if (!showOverlay) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50"
      style={{
        pointerEvents: "none",
        zIndex: 999998,
      }}
    />
  );
}
