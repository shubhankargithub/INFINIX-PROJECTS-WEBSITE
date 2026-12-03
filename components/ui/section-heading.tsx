import { type ReactNode } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  action,
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "right" | "center";
  action?: ReactNode;
}) {
  const alignment =
    align === "center" ? "items-center text-center" : align === "right" ? "items-end text-right" : "items-start";
  return (
    <div className={`flex flex-col gap-6 ${alignment}`}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <div className="flex w-full flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 className="max-w-3xl text-display-sm">{title}</h2>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
      {lede ? (
        <div className={`max-w-2xl text-lede text-ivory-muted ${align === "center" ? "mx-auto" : ""}`}>
          {lede}
        </div>
      ) : null}
    </div>
  );
}
