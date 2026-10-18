'use client';

import { useEffect, useRef } from 'react';

export default function BookingEmbed() {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const ORIGIN = "https://yescrew-dashboard.vercel.app";
    
    const handleMessage = (e: MessageEvent) => {
      if (e.data && e.data.type === "yescrew:embed:booked") {
        // GA4/GTM conversion event for confirmed bookings inside the iframe.
        const dlWindow = window as unknown as { dataLayer?: Record<string, unknown>[] };
        dlWindow.dataLayer = dlWindow.dataLayer ?? [];
        dlWindow.dataLayer.push({ event: "book_appointment" });
        dlWindow.dataLayer.push({ event: "appointment_booked" });
      }
      if (e.origin !== ORIGIN || !iframeRef.current) return;
      
      const d = e.data;
      if (d && d.type === "yescrew:embed:height" && typeof d.height === "number") {
        iframeRef.current.style.height = d.height + "px";
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  // Since 2026-10-05 this site's bookings go to Danny Sinohui / Thousand Oaks
  // Barbers (Yes Crew no longer works with Eli), so the widget is Danny's
  // CRM booking page, not the old Conejo Valley Barber one.
  return (
    <iframe
      ref={iframeRef}
      id="cvb-booking"
      src="https://yescrew-dashboard.vercel.app/book/aa670a66-b33f-4add-a785-8dbe52296049"
      title="Book an appointment with Thousand Oaks Barbers"
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      style={{
        width: '100%',
        maxWidth: '520px',
        minHeight: '840px',
        border: 0,
        display: 'block',
        margin: '0 auto',
      }}
    />
  );
}
