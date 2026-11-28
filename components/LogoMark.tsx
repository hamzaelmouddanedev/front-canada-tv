import type { CSSProperties } from "react";

/** The IPTV Pro streaming mark (play button + broadcast waves), drawn in currentColor. */
export function LogoMark({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} fill="none" aria-hidden>
      <path d="M5.5 7.2v9.6c0 .6.7 1 1.2.7l7.4-4.8a.85.85 0 0 0 0-1.4L6.7 6.5c-.5-.3-1.2.1-1.2.7z" fill="currentColor" />
      <path d="M16.2 9.4a3.8 3.8 0 0 1 0 5.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M18.8 6.9a7.4 7.4 0 0 1 0 10.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}
