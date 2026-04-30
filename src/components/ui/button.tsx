import * as React from "react";

import { cn } from "@/lib/cn";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: Props) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60 focus-visible:ring-offset-0",
        "disabled:pointer-events-none disabled:opacity-60",
        size === "sm" && "px-3 py-1.5 text-xs",
        size === "lg" && "px-5 py-3 text-base",
        variant === "primary" &&
          "border-violet-400/30 bg-violet-600/90 text-white hover:bg-violet-600",
        variant === "secondary" &&
          "border-white/15 bg-white/10 text-white hover:bg-white/15",
        variant === "ghost" &&
          "border-transparent bg-transparent text-white/90 hover:bg-white/10",
        variant === "danger" &&
          "border-rose-400/30 bg-rose-600/80 text-white hover:bg-rose-600",
        className
      )}
      {...props}
    />
  );
}

