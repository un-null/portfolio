import { APIResponseError } from "@notionhq/client";

import { notion } from "@/utils/notion";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ pageId: string }> },
) {
  const { pageId } = await params;

  try {
    const page = await notion.pages.retrieve({ page_id: pageId });
    const icon = "icon" in page ? page.icon : null;

    if (!icon || icon.type === "emoji") {
      return new Response("Not Found", { status: 404 });
    }

    const url = icon.type === "file" ? icon.file.url : icon.external.url;
    const upstream = await fetch(url, { cache: "no-store" });
    const contentType = upstream.headers.get("content-type") ?? "";

    if (!upstream.ok || !contentType.startsWith("image/")) {
      return new Response("Bad Gateway", { status: 502 });
    }

    return new Response(upstream.body, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    if (error instanceof APIResponseError && error.status === 404) {
      return new Response("Not Found", { status: 404 });
    }
    return new Response("Bad Gateway", { status: 502 });
  }
}
