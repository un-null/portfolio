import { Fragment, type ReactNode } from "react";

import type { RichTextItemResponse } from "@notionhq/client/build/src/api-endpoints";

import type { SelectColor } from "@/types/notion";

const textColors: Record<SelectColor, string> = {
  default: "",
  gray: "text-[#9A9DA0]",
  brown: "text-[#C49A7A]",
  orange: "text-[#E0A575]",
  yellow: "text-[#D8C878]",
  green: "text-[#8BC9A8]",
  blue: "text-[#8EB8E0]",
  purple: "text-[#B49BE0]",
  pink: "text-[#E09BC0]",
  red: "text-[#E58B8B]",
};

const backgroundColors: Record<SelectColor, string> = {
  default: "",
  gray: "bg-[#2d2f31]",
  brown: "bg-[#332a23]",
  orange: "bg-[#38291e]",
  yellow: "bg-[#332f1f]",
  green: "bg-[#1f2e28]",
  blue: "bg-[#1f2a33]",
  purple: "bg-[#2a2135]",
  pink: "bg-[#331f2b]",
  red: "bg-[#331f1f]",
};

export const RichText = ({ text }: { text: RichTextItemResponse[] }) => {
  if (text.length === 0) {
    return null;
  }

  return (
    <span className="whitespace-pre-wrap break-words">
      {text.map((item, index) => {
        let node: ReactNode = item.plain_text;

        if (item.annotations.code) {
          node = (
            <code className="rounded bg-[#232323] px-1 py-0.5 font-mono text-[0.9em]">
              {node}
            </code>
          );
        }
        if (item.annotations.bold) {
          node = <strong className="font-bold">{node}</strong>;
        }
        if (item.annotations.italic) {
          node = <em>{node}</em>;
        }
        if (item.annotations.strikethrough) {
          node = <s>{node}</s>;
        }
        if (item.annotations.underline) {
          node = <u>{node}</u>;
        }
        const color = item.annotations.color;
        const baseColor = color.replace("_background", "") as SelectColor;
        if (color.endsWith("_background")) {
          node = (
            <span className={`${backgroundColors[baseColor]} rounded-sm`}>
              {node}
            </span>
          );
        } else if (baseColor !== "default") {
          node = <span className={textColors[baseColor]}>{node}</span>;
        }
        if (item.href) {
          node = (
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:opacity-80"
            >
              {node}
            </a>
          );
        }

        return <Fragment key={index}>{node}</Fragment>;
      })}
    </span>
  );
};
