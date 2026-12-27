/** D10, first few: 24 px grid, 2 px stroke, corners cut at 60 degrees. */
const paths = {
  home: "M4 11l8-7 8 7v9h-5v-6H9v6H4z",
  table: "M3 8h18M6 8v12M18 8v12M9 8l1.5-4h3L15 8",
  calendar: "M4 6h16v14H4zM4 11h16M8 3v5M16 3v5",
  cart: "M3 4h3l2.5 11h9L20 7H7M9.5 19.5h.1M16.5 19.5h.1",
  pin: "M12 21l-6-9.5L8.5 5h7l2.500 6.500zM12 9.500v.1",
  clock: "M8 3.500h8l4.500 8.500L16 20.500H8L3.500 12zM12 7.500V12l3 2",
  call: "M5 4h4l1.500 5-2.500 1.500a12 12 0 005.500 5.500L15 13.500l5 1.500v4q-8 1-12-4T5 4z",
  bell: "M6 17V10l3-5h6l3 5v7l1.500 1.500h-15zM10.500 21h3",
  book: "M4 5h7l1 1.500L13 5h7v14h-7l-1 1-1-1H4zM12 6.500V20",
  parcel: "M4 8l8-4.500L20 8v8.500L12 21l-8-4.500zM4 8l8 4.500L20 8M12 12.500V21",
  person: "M9 4h6l2 3.500L15 11H9L7 7.500zM4 20l2-6h12l2 6",
  plan: "M4 4h16v16H4zM12 4v6M12 14v6M4 12h5M15 12h5",
  tick: "M4 12.500l5 5L20 6.500",
  list: "M4 6h16M4 12h16M4 18h10",
  chat: "M4 4.500h16v12h-9l-4 3.500v-3.500H4zM8 9h8M8 12.500h5",
  save: "M12 4v11M7 11l5 5 5-5M4 20h16",
} as const;
export type IconName = keyof typeof paths;

export function Icon({ name, size = 24 }: { name: IconName; size?: number | string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="miter" strokeLinecap="square" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
