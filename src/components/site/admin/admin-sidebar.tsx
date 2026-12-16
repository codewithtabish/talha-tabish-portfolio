"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import {
  ArrowUpRightIcon,
  DocumentTextIcon,
  FolderOpenIcon,
  OrganizeIcon,
} from "@/components/site/general/icons/icons-file";

const LINKS = [
  { href: "/admin", label: "Dashboard", Icon: OrganizeIcon },
  { href: "/admin/blogs", label: "Blogs", Icon: DocumentTextIcon },
  { href: "/admin/projects", label: "Projects", Icon: FolderOpenIcon },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-full flex-col border-b border-border bg-muted/30 p-4 lg:sticky lg:top-0 lg:h-dvh lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r">
      {/* Brand */}
      <Link href="/admin" className="flex items-center gap-3 px-2 lg:py-3">
        <span className="text-3xl font-black tracking-tighter text-brand">TT</span>
        <span>
          <span className="block text-lg font-bold leading-tight text-foreground">
            Talha Tabish
          </span>
          <span className="mt-1 inline-block rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-medium text-brand">
            Admin
          </span>
        </span>
      </Link>

      {/* Menu */}
      <nav aria-label="Admin" className="mt-4 flex gap-1 overflow-x-auto lg:mt-8 lg:flex-col lg:gap-2">
        {LINKS.map(({ href, label, Icon }) => {
          const active =
            href === "/admin" ? pathname === href : pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex shrink-0 items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors lg:gap-4 lg:py-3.5 lg:text-base",
                active
                  ? "bg-brand text-primary-foreground shadow-sm"
                  : "text-foreground hover:bg-brand-soft hover:text-brand",
              )}
            >
              <Icon className="size-5" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom link */}
      <div className="mt-auto hidden border-t border-border pt-4 lg:block">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-foreground hover:bg-brand-soft hover:text-brand"
        >
          <ArrowUpRightIcon className="size-5" />
          View website
        </Link>
      </div>
    </aside>
  );
}