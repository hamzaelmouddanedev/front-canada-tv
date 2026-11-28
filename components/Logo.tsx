import Link from "next/link";
import { LogoMark } from "./LogoMark";

const styles = {
  nav: { link: "", icon: "size-10 rounded-[10px]", text: "text-[1.3rem]" },
  footer: { link: "mb-4", icon: "size-9 rounded-[9px]", text: "text-[1.15rem]" },
};

export function Logo({ variant = "nav", href }: { variant?: "nav" | "footer"; href: string }) {
  const s = styles[variant];
  return (
    <Link href={href} className={`flex shrink-0 items-center gap-[0.6rem] ${s.link}`} aria-label="IPTV Pro">
      <span
        className={`bg-spectrum flex items-center justify-center shadow-[0_4px_18px_-4px_color-mix(in_oklab,var(--color-turquoise)_70%,transparent)] ring-1 ring-fg/15 ${s.icon}`}
        aria-hidden
      >
        <LogoMark className="size-[70%] text-ink" />
      </span>
      <span className={`font-extrabold tracking-[-0.5px] text-fg ${s.text}`}>
        IPTV<span className="text-vivid">Pro</span>
      </span>
    </Link>
  );
}
