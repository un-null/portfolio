import type { BookmarkBlockObjectResponse } from "@notionhq/client/build/src/api-endpoints";

import { RichText } from "./rich-text";

export const Bookmark = ({ block }: { block: BookmarkBlockObjectResponse }) => {
  const { url, caption } = block.bookmark;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="my-4 block rounded-lg border border-[#454B4E] bg-[#232323] p-4 transition-colors hover:bg-[#2a2a2a]"
    >
      {caption.length ? (
        <span className="block text-sm text-[#EEEEEE]">
          <RichText text={caption} />
        </span>
      ) : null}
      <span className="block break-all text-xs text-[#8A9096]">{url}</span>
    </a>
  );
};
