"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import {
  ArrowRightIcon,
  CloseIcon,
  MenuIcon,
} from "@/components/site/general/icons/icons-file";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Expertise", href: "/expertise" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

// Navbar is hidden only on the DETAIL pages under these routes
// (e.g. /blog/my-post, /projects/my-project).
// The listing pages (/blog and /projects) still show the navbar.
const HIDDEN_ROUTE_PREFIXES = ["/blog", "/projects"];

function shouldHideNavbar(pathname: string | null) {
  if (!pathname) return false;

  // Remove a trailing slash so "/blog/" is treated the same as "/blog"
  const normalized =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;

  return HIDDEN_ROUTE_PREFIXES.some((route) =>
    normalized.startsWith(`${route}/`)
  );
}

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;

  if (href === "/") return pathname === "/";

  return pathname === href || pathname.startsWith(`${href}/`);
}

/* -------------------------------------------------- */
/* Scroll state                                        */
/* -------------------------------------------------- */

const SCROLL_THRESHOLD = 8;

function subscribeToScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });

  return () => window.removeEventListener("scroll", callback);
}

const getScrolledSnapshot = () => window.scrollY > SCROLL_THRESHOLD;
const getScrolledServerSnapshot = () => false;

/* -------------------------------------------------- */
/* Public component                                    */
/* -------------------------------------------------- */

export function Navbar({ className }: { className?: string }) {
  return (
    <React.Suspense fallback={null}>
      <NavbarWithPathname className={className} />
    </React.Suspense>
  );
}

/* -------------------------------------------------- */
/* Route detection                                     */
/* -------------------------------------------------- */

function NavbarWithPathname({
  className,
}: {
  className?: string;
}) {
  const pathname = usePathname();

  // Hide navbar only on individual blog posts and project detail pages.
  if (shouldHideNavbar(pathname)) {
    return null;
  }

  return (
    <NavbarView pathname={pathname} className={className} />
  );
}

/* -------------------------------------------------- */
/* Navbar view                                         */
/* -------------------------------------------------- */

function NavbarView({
  pathname,
  className,
}: {
  pathname: string | null;
  className?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const headerRef = React.useRef<HTMLElement>(null);

  const scrolled = React.useSyncExternalStore(
    subscribeToScroll,
    getScrolledSnapshot,
    getScrolledServerSnapshot
  );

  // Close mobile menu on Escape or outside click.
  React.useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);

    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className={cn("sticky top-0 z-50 w-full", className)}
    >
      {/* Frosted background on scroll */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2",
          "border-b border-border/60 bg-background/80 backdrop-blur-xl backdrop-saturate-150",
          "shadow-[0_8px_30px_-12px_rgb(26_26_31/0.18)]",
          "transition-opacity duration-300 ease-out",
          scrolled ? "opacity-100" : "opacity-0"
        )}
      />

      <div
        className={cn(
          "grid grid-cols-[1fr_auto] items-center transition-[padding] duration-300 ease-out lg:grid-cols-[1fr_auto_1fr]",
          scrolled ? "py-2 sm:py-2.5" : "py-3 sm:py-4"
        )}
      >
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          aria-label="Talha Tabish — Home"
          className="group -ml-5 inline-flex items-center justify-self-start rounded-lg sm:-ml-6"
        >
          <Image
            src="/images/logo-1500x300.webp"
            alt="Talha Tabish"
            width={1500}
            height={300}
            sizes="(min-width: 640px) 240px, 200px"
            preload
            className="h-10 w-auto transition-transform duration-300 ease-out group-hover:scale-[1.03] sm:h-12"
          />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {NAV_LINKS.map(({ label, href }) => {
              const active = isActive(pathname, href);

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative inline-block py-1.5 text-sm font-medium transition-colors duration-200",
                      active
                        ? "text-brand"
                        : "text-foreground/80 hover:text-brand"
                    )}
                  >
                    {label}

                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-brand transition-transform duration-300 ease-out",
                        active
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Desktop CTA */}
        <Link
          href="/contact"
          className="group hidden items-center gap-2 justify-self-end rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:bg-brand-dark hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:inline-flex"
        >
          Let&apos;s Work Together

          <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex size-10 items-center justify-center justify-self-end rounded-full text-brand transition-colors hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:hidden"
        >
          {open ? (
            <CloseIcon className="size-6" />
          ) : (
            <MenuIcon className="size-6" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          "absolute inset-x-0 top-full origin-top transition-all duration-200 ease-out lg:hidden",
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0"
        )}
      >
        <nav
          aria-label="Mobile"
          className="rounded-2xl border border-border bg-card p-3 shadow-lg"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map(({ label, href }) => {
              const active = isActive(pathname, href);

              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                      active
                        ? "bg-brand-soft text-brand"
                        : "text-foreground/80 hover:bg-muted hover:text-brand"
                    )}
                  >
                    {label}

                    {active && (
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-brand"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-brand-dark"
          >
            Let&apos;s Work Together

            <ArrowRightIcon className="size-4" />
          </Link>
        </nav>
      </div>
    </header>
  );
}