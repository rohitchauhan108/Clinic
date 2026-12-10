import type { ReactNode, SVGProps } from "react";

const paths: Record<string, ReactNode> = {
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  whatsapp: (
    <>
      <path d="M3 21l1.65-3.8A9 9 0 1 1 7.6 20.1L3 21" />
      <path d="M8.8 8.6c-.2 3.4 3 6.8 6.6 6.6l.9-1.4-2-1.1-.9.8a4.2 4.2 0 0 1-2.1-2.1l.8-.9-1-2z" />
    </>
  ),
  pin: (<><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>),
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  mail: (<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowUp: <path d="M12 19V5M6 11l6-6 6 6" />,
  chevL: <path d="m15 6-6 6 6 6" />,
  chevR: <path d="m9 6 6 6-6 6" />,
  chevD: <path d="m6 9 6 6 6-6" />,
  minus: <path d="M5 12h14" />,
  play: <path d="M8 5v14l11-7z" fill="currentColor" stroke="none" />,
  cart: (<><path d="M3 4h2l2.4 11h10.2L20 7H6.2" /><circle cx="9" cy="19" r="1.4" /><circle cx="17" cy="19" r="1.4" /></>),
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  user: (<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>),
  plus: <path d="M12 5v14M5 12h14" />,
  check: <path d="m5 12 5 5L20 7" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h10" />,
  star: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" fill="currentColor" stroke="none" />,
  calendar: (<><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>),
  shield: (<><path d="M12 3 4 6v6c0 5 3.4 8.3 8 9 4.6-.7 8-4 8-9V6z" /><path d="m9 12 2 2 4-4" /></>),
  award: (<><circle cx="12" cy="9" r="6" /><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7" /></>),
  quote: <path d="M7 7h4v4c0 3-1.5 5-4 6M15 7h4v4c0 3-1.5 5-4 6" />,
  facebook: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8z" />,
  instagram: (<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" /></>),
  youtube: (<><rect x="2" y="5" width="20" height="14" rx="4" /><path d="m10 9 5 3-5 3z" fill="currentColor" /></>),
  // treatment icons
  osteo: (<><path d="M7 4a2.5 2.5 0 0 0-1 4.8L14.8 18a2.5 2.5 0 1 0 4.8-1 2.5 2.5 0 1 0-1-4.8L9.8 3.4A2.5 2.5 0 1 0 7 4z" /></>),
  needle: (<><path d="m4 20 9-9M13 11l2-2 4 4-2 2zM16 6l2-2M18 4l2 2M10 14l-2-2" /></>),
  bolt: <path d="M13 3 5 13h6l-1 8 8-10h-6z" />,
  tape: (<><path d="M4 15c4-1 7-4 8-8M8 18c4-1 8-4 10-9" /><circle cx="17" cy="17" r="3" /></>),
  align: (<><circle cx="12" cy="4.5" r="1.8" /><path d="M12 7v13M7 10h10M9 21l3-4 3 4" /></>),
  pulse: <path d="M3 12h4l2-5 4 10 2-5h6" />,
  acu: (<><path d="M12 3v8M9 6h6" /><circle cx="12" cy="15" r="5" /><path d="m10 15 1.5 1.5L14 13" /></>),
  spine: (<><rect x="9" y="2.5" width="6" height="3" rx="1.5" /><rect x="8.5" y="7" width="7" height="3" rx="1.5" /><rect x="8" y="11.5" width="8" height="3" rx="1.5" /><rect x="8.5" y="16" width="7" height="3" rx="1.5" /><path d="M12 19v2.5" /></>),
  table: (<><path d="M3 10h13l2-2h3M3 10v3h18v-3M6 13v6M18 13v6" /></>),
};

export type IconKey = keyof typeof paths;

export function Icon({ name, size = 20, ...rest }: { name: string; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
