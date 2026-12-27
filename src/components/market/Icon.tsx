/** D10. 24 px grid, 2 px stroke, corners cut at 60 degrees. `fill` is for the two food marks and small dots. */
const paths = {
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "M6.500 5l11 14M17.500 5l-11 14",
  home: "M4 11l8-7 8 7v9h-5v-6H9v6H4z",
  call: "M5 4h4l1.500 5-2.500 1.500a12 12 0 005.500 5.500L15 13.500l5 1.500v4q-8 1-12-4T5 4z",
  chat: "M4 4.500h16v12h-9l-4 3.500v-3.500H4zM8 9h8M8 12.500h5",
  share: "M12 15V4M8 8.500L12 3.500l4 5M7 11H4v9h16v-9h-3",
  save: "M12 4v11M8 10.500l4 5 4-5M4 20h16",
  language: "M2 19L6 7l4 12M3.500 15h5M13 5.500h9M20 5.500V19M13.400 10q.9-1.700 2.600-1.500 1.900.3 1.600 1.900-.3 1.500-2.200 1.600 2.500 0 2.500 2.200 0 2.400-2.300 2.400-1.700 0-2.500-1.500M17.900 13H20",
  arrow: "M4 12h15.500M15.500 5l4 7-4 7",
  down: "M5 9l7 7 7-7",
  tick: "M4 12.500l5 5L20 6.500",
  pin: "M12 21l-6-9.500L8.500 5h7l2.500 6.500zM12 9.500v.1",
  clock: "M8 3.500h8l4.500 8.500L16 20.500H8L3.500 12zM12 7.500V12l3 2",
  calendar: "M4 6h16v14H4zM4 11h16M8 3v5M16 3v5",
  bell: "M6 17V10l3-5h6l3 5v7l1.500 1.500h-15zM10.500 21h3",
  person: "M9 4h6l2 3.500L15 11H9L7 7.500zM4 20l2-6h12l2 6",
  list: "M4 6h16M4 12h16M4 18h10",
  rupee: "M6.500 4h11M6.500 8.500h11M9 4q5.500 0 5.500 4.300T9 12.800H6.500L14 20.500",
  cart: "M3 4h3l2.500 11h9L20 7H7M9.500 19.500h.1M16.500 19.500h.1",
  parcel: "M4 8l8-4.500L20 8v8.500L12 21l-8-4.500zM4 8l8 4.500L20 8M12 12.500V21",
  table: "M3 8h18M6 8v12M18 8v12M9 8l1.500-4h3L15 8",
  veg: "M4 4h16v16H4z",
  nonveg: "M4 4h16v16H4z",
  token: "M3 6h18v3.500L19.500 12l1.500 2.500V18H3v-3.500L4.500 12 3 9.500zM10.500 10.300l2-1.300v6",
  book: "M4 5h7l1 1.500L13 5h7v14h-7l-1 1-1-1H4zM12 6.500V20",
  plan: "M4 4h16v16H4zM12 4v6M12 14v6M4 12h5M15 12h5",
  key: "M5 7.700h5l2.500 4.300-2.500 4.300H5L2.500 12zM12.500 12H21v4M17 12v3",
  domain: "M7.500 4.200h9L21 12l-4.500 7.800h-9L3 12zM3 12h18M12 4.200L8.500 12l3.500 7.800 3.500-7.800z",
  code: "M8 5l-4 7 4 7M16 5l4 7-4 7",
  app: "M7 2.500h10v19H7zM10.500 18h3",
  website: "M3 4.500h18v15H3zM3 9h18M6 6.800h.1M9 6.800h.1M7 13h6M7 16h4",
  webapp: "M3 5h18v11.500H3zM1.500 20h21M7 10.500l2.300 2.300L14.500 8",
  dashboard: "M4 3.500v17h17M8.500 16.500v-4M13 16.500V7M17.500 16.500v-7",
  crm: "M4 3.500h16v17H4zM10.500 9.500h.1M8 15l1-2.500h3.200l1 2.500M15 8.500h2M15 12.500h2",
  automation: "M3 4h7v6H3zM14 14h7v6h-7zM10 7h7.500v7M14.800 11.500l2.700 2.500 2.700-2.500M6.500 10v7H14",
  shield: "M12 3l8 3v7q0 5-8 8-8-3-8-8V6zM8.500 12l2.500 2.500 4.500-5",
} as const;
const fill: Partial<Record<IconName, string>> = { veg: "M12 7.500a4.500 4.500 0 110 9 4.500 4.500 0 010-9z", nonveg: "M12 7.200l5 8.660H7z" };
export type IconName = keyof typeof paths;

export function Icon({ name, size = 24 }: { name: IconName; size?: number | string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="miter" strokeLinecap="square" aria-hidden="true">
      <path d={paths[name]} />
      {fill[name] && <path d={fill[name]} fill="currentColor" stroke="none" />}
    </svg>
  );
}
