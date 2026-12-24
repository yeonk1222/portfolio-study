"use client";

import { categories } from "@/data/categories";
import { Work } from "@/types/work";
import { Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

type SearchDialogProps = {
  works: Work[];
};

// 입력칸이 비어 있을 떄 보여 줄 추천 검색어
const suggestions = [
  "브랜드 필름",
  "쇼츠",
  "다큐",
  "모션그래픽",
  "상세페이지",
  "After Effects",
];

// 분야 id("video")를 화면에 보이는 이름("영상편집")으로 바꾼다.
function getCategoryLabel(id: string) {
  return categories.find((category) => category.id === id)?.label;
}

export function SearchDialog({ works }: SearchDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  // 친 글자를 낱말로 나누고, 낱말이 모두 들어 있는 작업만 남긴다
  const words = query.toLowerCase().split(" ");
  const results = works.filter((work) => {
    const text = [
      work.title,
      getCategoryLabel(work.category),
      work.kind,
      work.summary,
      ...work.tools,
      ...work.role,
    ]
      .join("")
      .toLowerCase()
      .replaceAll(" ", "");

    return words.every((word) => text.includes(word));
  });

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="cusor-pointer transition-opacity hover:opacity-70"
      >
        <Search />
      </button>

      <dialog
        ref={dialogRef}
        onClick={(event) => {
          // 창 안쪽이 아니라 창 바깥을 눌렀을 때 닫힘
          if (event.target === event.currentTarget) close();
        }}
        className="mx-auto mt-18 w-[92vw] max-w-240 rounded-md bg-card text-foreground backdrop:bg-black/90"
      >
        <div className="flex items-center gap-3 border-b border-border px-5 focus-within:border-primary">
          <Search className="shrink-0 text-muted-foreground" />

          <input
            ref={inputRef}
            type="text"
            placeholder="작업 이름, 분야, 도구로 찾아보세요 &#129392;"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              console.log(query);
            }}
            className="h-16 min-w-0 flex-1 text-base outline-none placeholder:text-faint-foreground lg:text-lg"
          />
          {/* &#129392; = 하트표정 엔티티 코드 */}

          <button
            type="button"
            onClick={close}
            className="flex size-11 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <X className="size-5" />
          </button>
        </div>

        <div
          className="max-h-[calc(100dvh-185px)] overflow-y-auto
        overscroll-y-contain p-5"
        >
          {/* 추천 검색어 그리기 */}
          {query === "" && (
            <div className="mb-5">
              <p className="text-sm leading-tight font-bold text-myted-foreground">
                이런 검색어는 어떠세요?
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {suggestions.map((word) => (
                  <li key={word}>
                    <button
                      type="button"
                      onClick={() => {
                        setQuery(word);
                        inputRef.current?.focus();
                      }}
                      className="h-8.5 rounded-full border border-border px-3.5 text-sm hover:border-foreground"
                    >
                      {word}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 개수 보여주기 */}
          <p className="text-sm leading-tight font-bold text-muted-foreground">
            {query === "" && <>전체 작업 {works.length}개</>}
            {query !== "" && results.length > 0 && (
              <>
                '{query}' 작업 <span>{results.length}</span>개
              </>
            )}
            {results.length === 0 && (
              <>
                '{query}'에 맞는 작업이 없어요. 다른 단어로 찾아보세요! &#9752;{" "}
                {/* &#9752; = 세잎클로버 엔티티코드*/}
              </>
            )}
          </p>

          {/* 결과 카드 그리기 */}
          <ul className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6">
            {results.map((work) => (
              <li key={work.slug}>
                <Link
                  href={`/works/${work.slug}`}
                  onClick={close}
                  className="group block"
                >
                  <div
                    className="relative aspect-238/343 overflow-hidden
                  rounded-sm bg-background"
                  >
                    <Image
                      src={work.poster.src}
                      alt={work.title}
                      fill
                      sizes="160px"
                      className="object-cover transition-opacity group-hover:opacity-80"
                    />
                    {work.kind && (
                      <span className="absolute bottom-1.5 left-1.5 rounded-sm bg-background/75 px-1.5 py-0.5 text-xs leading-none font-bold inset-ring inset-ring-foreground/30">
                        {work.kind}
                      </span>
                    )}
                    {work.duration && (
                      <span className="absolute right-1.5 bottom-1.5 rounded-sm bg-background/70 px-1 py-0.5 text-xs leading-none font-semibold tabular-nums">
                        {work.duration}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-tight text-muted-foreground group-hover:text-foreground">
                    {work.title}
                  </p>
                  <p className="text-xs leading-normal text-meta-foreground">
                    {getCategoryLabel(work.category)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
