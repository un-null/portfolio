import type { ReactNode } from "react";

import type { CalloutBlockObjectResponse } from "@notionhq/client/build/src/api-endpoints";

import type { SelectColor } from "@/types/notion";

import { RichText } from "./rich-text";

const calloutColors: Record<SelectColor, string> = {
  default: "border-[#454B4E] bg-[#232323]",
  gray: "border-[#55575a] bg-[#2d2f31]",
  brown: "border-[#6b5545] bg-[#332a23]",
  orange: "border-[#7a5438] bg-[#38291e]",
  yellow: "border-[#756a3c] bg-[#332f1f]",
  green: "border-[#416957] bg-[#1f2e28]",
  blue: "border-[#3f6380] bg-[#1f2a33]",
  purple: "border-[#68518a] bg-[#2a2135]",
  pink: "border-[#7c4a68] bg-[#331f2b]",
  red: "border-[#7b4444] bg-[#331f1f]",
};

export const Callout = ({
  block,
  children,
}: {
  block: CalloutBlockObjectResponse;
  children?: ReactNode;
}) => {
  const icon = block.callout.icon;
  const emoji = icon?.type === "emoji" ? icon.emoji : null;
  const hasText = block.callout.rich_text.length > 0;
  const color = block.callout.color.replace("_background", "") as SelectColor;

  return (
    <div
      className={`my-4 flex gap-3 rounded-lg border p-4 ${calloutColors[color]}`}
    >
      {emoji ? (
        <span className="shrink-0" aria-hidden>
          {emoji}
        </span>
      ) : null}
      <div className="min-w-0 flex-1">
        {hasText ? <RichText text={block.callout.rich_text} /> : null}
        {children}
      </div>
    </div>
  );
};
