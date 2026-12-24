import Link from "next/link";
import { profile } from "@/data/profile";
import { categories } from "@/data/categories";
import { HeaderNav, HeaderNavFallback } from "./header-nav";
import { Suspense } from "react";
import { MobileMenu } from "./mobile-menu";
import { SearchDialog } from "./search-dialog";
import { getPublishedWorks } from "@/data/works";

// 메뉴 다섯 개 — 분야 세 개 + 전체 작업 + 소개
const navItems = [
  ...categories.map((category) => ({
    label: category.label,
    href: `/works?category=${category.id}`,
  })),
  { label: "전체 작업", href: "/works" },
  { label: "소개", href: "/about" },
];

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-background ">
      <div
        className="flex h-17.5 items-center gap-3 px-4
      sm:gap-6 lg:gap-10 lg:px-12"
      >
        <Link
          href="/"
          className="shrink-0 text-2xl font-black uppercase italic tracking-tight text-primary text-shadow-lg text-shadow-shadow sm:text-shadow-none"
        >
          {profile.siteName}
        </Link>

        <nav className="hidden md:block">
          {/* 지금 주소(? 뒤)는 미리 만들어 둘 때 알 수 없어, 그동안 표시 없는 메뉴를 먼저 보여 준다 */}
          <Suspense fallback={<HeaderNavFallback items={navItems} />}>
            <HeaderNav items={navItems} />
          </Suspense>
        </nav>

        <div className="ml-auto flex items-center gap-3 sm:gap-5">
          <SearchDialog works={getPublishedWorks()} />
          <MobileMenu items={navItems} />
        </div>
      </div>
    </header>
  );
}
