import { categories } from "@/data/categories";
import { Category } from "@/types/work";
import Link from "next/link";

type CategoryTabsProps = {
  current?: Category;
};

export default function CategoryTabs({ current }: CategoryTabsProps) {
  const tabs = [
    { label: "전체", href: "/works", isCurrent: !current },
    ...categories.map((category) => ({
      label: category.label,
      href: `/works?category=${category.id}`,
      isCurrent: category.id === current?.id,
    })),
  ];
  // ... = 다 분해하라는 뜻

  return (
    <nav>
      <ul className="flex gap-1 overflow-x-auto scrollbar-none">
        {tabs.map((tab) => (
          <li key={tab.href} className="shrink-0">
            <Link
              href={tab.href}
              scroll={false}
              className={`inline-flex h-8.5 items-center rounded-full px-3.25
              text-sm leading-none transition-colors
              ${tab.isCurrent ? "bg-foreground/20 font-bold" : "hover:bg-foreground/10"}`}
            >
              {tab.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
