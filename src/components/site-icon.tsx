const strokeIcons = {
  arrow: <><path d="M4 12h15m-6-6 6 6-6 6" /></>,
  external: <path d="M7 17 17 7M7 7h10v10" />,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18m-13 5h2m4 0h2" /></>,
  code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18" />,
  devices: <><rect x="2" y="4" width="15" height="11" rx="2" /><rect x="14" y="9" width="8" height="12" rx="2" /><path d="M2 19h8" /></>,
  network: <>
    <path d="m6.5 7.5 3.5 3m7.5-3-3.5 3m-7.5 6 3.5-3m7.5 3-3.5-3" />
    <circle cx="5" cy="6" r="2" /><circle cx="19" cy="6" r="2" />
    <circle cx="12" cy="12" r="2.5" />
    <circle cx="5" cy="18" r="2" /><circle cx="19" cy="18" r="2" />
  </>,
  game: <><path d="M7 7h10a4 4 0 0 1 4 3l1 6a2.5 2.5 0 0 1-4 2l-3-2H9l-3 2a2.5 2.5 0 0 1-4-2l1-6a4 4 0 0 1 4-3Z" /><path d="M6 12h4m-2-2v4m8-2h.01m3-2h.01" /></>,
  shapes: <><circle cx="7" cy="7" r="4" /><rect x="13" y="3" width="8" height="8" rx="1" /><path d="m12 13 5 8H7z" /></>,
  book: <path d="M12 6v15M3 4c4 0 7 0 9 2 2-2 5-2 9-2v14c-4 0-7 0-9 3-2-3-5-3-9-3Z" />,
  chat: <><path d="M6 17l-3 3v-6a7 7 0 0 1 7-9h4a7 7 0 1 1 0 14h-4a7 7 0 0 1-4-2Z" /><path d="M8 12h8" /></>,
  presentation: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="m8 21 4-5 4 5M8 11l3-3 3 3 2-2" /></>,
  door: <path d="M3 21h18M6 21V5a2 2 0 0 1 1.5-2l6-1.5A2 2 0 0 1 16 3.5V21m0-17h2a2 2 0 0 1 2 2v15m-8-9h.01" />,
  idea: <><path d="M8 17v-2c0-1.5-3.5-3-3.5-7a7.5 7.5 0 1 1 15 0c0 4-3.5 5.5-3.5 7v2zM9 20h6m-5 3h4" /><path d="m10 9 2 2 2-2m-2 2v5" /></>,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  instagram: <><rect x="2.5" y="2.5" width="19" height="19" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
} as const;

const brandIcons = {
  x: "M17.3 3h3.1l-6.8 7.8L21.6 21h-6.3l-4.9-6.4L4.8 21H1.7l7.3-8.4L1.4 3h6.5l4.4 5.8L17.3 3Zm-1.1 16.2h1.7L7 4.7H5.2l11 14.5Z",
  github: "M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.34-3.79-1.34-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.68.08-.68 1.13.08 1.73 1.16 1.73 1.16 1 1.73 2.64 1.23 3.28.94.1-.74.39-1.23.71-1.52-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.16a10.78 10.78 0 0 1 5.63 0c2.15-1.46 3.1-1.16 3.1-1.16.62 1.55.23 2.69.12 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.63 5.28-5.14 5.55.4.35.77 1.04.77 2.1v3.08c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z",
  note: "M3 3.5c2.7 0 6.3-.1 9.1 0 3.9.1 6.7 1.8 6.8 6.6.1 2.7 0 10.4 0 10.4h-4.4v-9.3c0-2.1-.7-3.4-2.4-3.6-1.4-.2-4.7-.1-4.7-.1v13H3V3.5Z",
} as const;

export type SiteIconName = keyof typeof strokeIcons | keyof typeof brandIcons;

export default function SiteIcon({ name, size = 24 }: { name: SiteIconName; size?: number }) {
  if (name === "x" || name === "github" || name === "note") {
    return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d={brandIcons[name]} /></svg>;
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      {strokeIcons[name]}
    </svg>
  );
}
