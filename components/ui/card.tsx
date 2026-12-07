import type { HTMLAttributes } from "react";

type CardTone = "default" | "subtle" | "raised";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  tone?: CardTone;
};

export function Card({
  tone = "default",
  className = "",
  ...props
}: CardProps) {
  return (
    <div
      className={["card", `card--${tone}`, className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}
