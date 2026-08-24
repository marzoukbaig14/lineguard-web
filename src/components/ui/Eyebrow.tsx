import { clsx } from "@/lib/clsx";

/** Mono tracked label with an accent tick — reads like a vision-system readout. */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={clsx(
        "flex items-center gap-2.5 font-mono text-step--1 uppercase tracking-[0.28em] text-fg-muted",
        className,
      )}
    >
      <span aria-hidden className="h-px w-6 bg-accent" />
      {children}
    </p>
  );
}
