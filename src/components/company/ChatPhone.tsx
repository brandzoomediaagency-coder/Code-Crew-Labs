import { paint, SHADE } from "../market/ink";

/** A phone with a chat on it, drawn like the other things on the counter. Ground at y = 0. */
export function ChatPhone() {
  return (
    <g>
      <path fill={SHADE} d="M2 0h118l16 13H20z" />
      <path fill={paint.ink[1]} d="M0-206q0-12 12-12h96q12 0 12 12V-12q0 12-12 12H12Q0 0 0-12z" />
      <path fill="#e9e2d6" d="M8-202h104v186H8z" /><path fill="#0b5d4c" d="M8-202h104v26H8z" /><circle cx="22" cy="-189" r="7" fill="#ffb31a" /><path fill="#fff" d="M35-193h40v7H35z" />
      <path fill="#fff" d="M15-164h58v28H15z" /><path fill="#c3cdc9" d="M21-157h44v4H21zM21-148h28v4H21z" />
      <path fill="#cdeed2" d="M41-126h64v38H41z" /><path fill="#8cc79a" d="M48-118h49v4H48zM48-109h42v4H48zM48-100h22v4H48z" />
      <path fill="#fff" d="M15-78h46v20H15z" /><path fill="#c3cdc9" d="M21-71h33v4H21z" />
      <path fill="#fff" d="M12-42h76v20H12z" /><circle cx="100" cy="-32" r="10" fill="#1f8f4e" /><path fill="#fff" d="M96-37l9 5-9 5z" />
    </g>
  );
}
