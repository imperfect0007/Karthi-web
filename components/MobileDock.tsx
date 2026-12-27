"use client";

import { company } from "@/lib/content";

export function MobileDock() {
  const text = encodeURIComponent("Hello, I would like to know more about Madhubana plots in Hebbya.");
  return (
    <div className="dock">
      <a className="btn" href={`tel:${company.phone}`}>
        Call
      </a>
      <a className="btn btn-line" href={`https://wa.me/${company.whatsapp}?text=${text}`} target="_blank" rel="noreferrer">
        WhatsApp
      </a>
    </div>
  );
}
