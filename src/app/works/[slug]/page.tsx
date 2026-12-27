import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import ActionIcon from "@/components/icons/action-icon";
import Icon from "@/components/icons/icon";
import StackIcon from "@/components/icons/stack-icon";
import { Blocks } from "@/components/notion/block-to-jsx";
import { getAllWorks, getPageById } from "@/utils/notion";

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const { result } = await getAllWorks();
  const work = result.find((item) => item.slug === slug);

  if (!work) {
    return {};
  }

  return {
    title: work.title,
    description: `${work.title} — works by null`,
    openGraph: {
      title: work.title,
      description: `${work.title} — works by null`,
      type: "article",
    },
  };
}

const WorkDetailFallback = () => (
  <div className="animate-pulse">
    <div className="mt-4 h-4 w-16 rounded bg-[#2a2a2a]" />
    <div className="mt-8 h-8 w-48 rounded bg-[#2a2a2a]" />
    <div className="mt-3 h-3 w-40 rounded bg-[#2a2a2a]" />
  </div>
);

export default function WorkDetail(props: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<WorkDetailFallback />}>
      <WorkDetailContent params={props.params} />
    </Suspense>
  );
}

async function WorkDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { result } = await getAllWorks();
  const work = result.find((item) => item.slug === slug);

  if (!work) {
    notFound();
  }

  const blocks = await getPageById(work.id).catch(() => null);
  const externalUrl = work.domain;

  return (
    <article className="text-[#EEEEEE]">
      <Link
        href="/"
        className="mt-4 flex items-center gap-2 text-sm hover:text-[#EEEEEE]"
      >
        <Icon type="ArrowLeft" size={14} />
        Back
      </Link>
      <header className="mt-8">
        <div className="flex items-start gap-3">
          {work.icon ? (
            work.icon.type === "emoji" ? (
              <span className="text-3xl leading-none" aria-hidden>
                {work.icon.emoji}
              </span>
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={
                  work.icon.type === "file"
                    ? `/api/notion-icon/${work.id}`
                    : work.icon.url
                }
                alt=""
                className="h-8 w-8 rounded-sm object-cover"
              />
            )
          ) : null}
          <div className="flex items-start gap-3">
            <h1 className="text-2xl font-bold">{work.title}</h1>
            {work.archived ? (
              <span className="mt-1 rounded border border-[#4A2A2A] bg-[#2A1A1A] px-1.5 py-0.5 text-[10px] text-[#E5726B]">
                archived
              </span>
            ) : null}
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <span className="font-mono text-[10px] text-zinc-400">
            {work.date}
          </span>
          <ul className="flex space-x-2">
            {work.langs.map((lang) => (
              <li key={lang.name}>
                <span title={lang.name}>
                  <StackIcon type={lang.name} />
                </span>
              </li>
            ))}
          </ul>
          <div className="ml-auto flex items-center gap-2 text-xs">
            {externalUrl ? (
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-white"
              >
                Website
              </a>
            ) : null}
            <ActionIcon href={work.github_url ?? ""} />
          </div>
        </div>
      </header>
      {blocks?.length ? (
        <div className="mt-8 text-sm">
          <Blocks blocks={blocks} />
        </div>
      ) : null}
    </article>
  );
}
