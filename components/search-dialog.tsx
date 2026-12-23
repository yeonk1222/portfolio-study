"use client";

import { Search, X } from "lucide-react";
import { useRef, useState } from "react";

export function SearchDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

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
            type="text"
            placeholder="작업 이름, 분야, 도구로 찾아보세요."
            className="h-16 min-w-0 flex-1 text-base outline-none placeholder:text-faint-foreground lg:text-lg"
          />

          <button
            type="button"
            onClick={close}
            className="flex size-11 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <X className="size-5" />
          </button>
        </div>
      </dialog>
    </>
  );
}
