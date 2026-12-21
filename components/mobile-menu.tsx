"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { NavItem } from "./header-nav";

type MobileMenuProps = {
  items: NavItem[];
};

export function MobileMenu({ items }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="ml-auto md:hidden">
      <button
        type="button"
        className="flex size-11 items-center justify-center"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X /> : <Menu />}
      </button>

      <nav
        className="
        fixed inset-x-0 top-17.5 bottom-0 px-4 bg-background"
        hidden={!isOpen}
      >
        <ul>
          {items.map((item) => {
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block border-b border-border py-5 text-xl leading-normal font-bold"
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
