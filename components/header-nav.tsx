"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

export type NavItem = {
  label: string;
  href: string;
};

type HeaderNavProps = {
  items: NavItem[];
};

type NavListProps = {
  items: NavItem[];
  currentHref: string | null;
};

// 지금 주소(경로 + ? 뒤)를 읽어 메뉴 목록에 넘긴다
export function HeaderNav({ items }: HeaderNavProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.toString();
  const currentHref = query ? `${pathname}?${query}` : pathname;
  return <NavList items={items} currentHref={currentHref} />;
}

// 주소를 읽기 전에 잠깐 보일 메뉴 — 지금 페이지 표시 없이
export function HeaderNavFallback({ items }: HeaderNavProps) {
  return <NavList items={items} currentHref={null} />;
}

// 메뉴 목록 — 16px, 흰색 60%, 지금 페이지는 굵은 흰색(다 만든 사이트에서 잰 값)
function NavList({ items, currentHref }: NavListProps) {
  return (
    <ul className="flex items-center gap-8">
      {items.map((item) => {
        const isCurrent = item.href === currentHref;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              className={`text-base leading-none transition-colors hover:text-foreground 
                ${isCurrent ? "font-bold text-[#D2FFF6FF]" : "text-foreground/60"}`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
