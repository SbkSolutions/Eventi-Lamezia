/**
 * Icone SVG inline (stroke, currentColor) per zone e attività.
 * Nessuna dipendenza esterna: si adattano al colore del contesto e al tema.
 */
const ZONE_ICONS = {
  'parchi-nazionali': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19h18L14.5 7 11 12.5 8.5 9 3 19z"/><circle cx="17.5" cy="6" r="1.4"/></svg>',
  'riserve-naturali': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21c8-1 13-6 14-14C11 8 6 13 5 21z"/><path d="M5 21c2-4 5-7 9-9"/></svg>',
  'aree-urbane': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V10l4-3 4 3v11"/><path d="M13 21v-6l3-2 5 3v5"/></svg>',
  costa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 14c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M2 19c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/></svg>'
};

const ACTIVITY_ICONS = {
  trekking: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17V6a2 2 0 0 1 2-2h2v8l3 2h7a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/></svg>',
  famiglie: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="7" r="2.1"/><path d="M3.5 20v-2a4 4 0 0 1 4-4h1a4 4 0 0 1 4 4v2"/><circle cx="17.5" cy="9" r="1.6"/><path d="M14.8 20v-1.4a3.1 3.1 0 0 1 3.1-3.1h0a3.1 3.1 0 0 1 3.1 3.1V20"/></svg>',
  birdwatching: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="9" width="6" height="8" rx="2"/><rect x="15" y="9" width="6" height="8" rx="2"/><path d="M9 11h6"/><path d="M8 9 6 5"/><path d="M16 9l2-4"/></svg>',
  torrentismo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/></svg>',
  mountainbike: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="17" r="3.1"/><circle cx="18" cy="17" r="3.1"/><path d="M6 17l4-8h4l4 8"/><path d="M10 9h4"/><path d="M14 9l2-3"/></svg>',
  speleologia: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20c1-8 5-14 9-14s8 6 9 14"/><path d="M8 20c.5-4 2-7 4-7s3.5 3 4 7"/></svg>',
  benessere: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15c3-5 1-6 3-10"/><path d="M9 15c3-5 1-6 3-10"/><path d="M14 15c3-5 1-6 3-10"/><path d="M3 19a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3"/></svg>'
};
