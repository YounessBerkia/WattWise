"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Plus,
  BarChart3,
  Euro,
  History,
  Settings,
  MoreHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";

const primaryNavItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/add-entry", icon: Plus, label: "Eintrag" },
  { href: "/analytics", icon: BarChart3, label: "Analyse" },
];

const moreNavItems = [
  { href: "/costs", icon: Euro, label: "Kosten" },
  { href: "/history", icon: History, label: "Verlauf" },
  { href: "/settings", icon: Settings, label: "Einstellungen" },
];

/**
 * Bottom navigation bar for mobile devices with popover menu for additional routes
 */
export function MobileNav() {
  const pathname = usePathname();
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);

  const isMoreRouteActive = moreNavItems.some((item) => pathname === item.href);
  const isMoreHighlighted = isMoreOpen || isMoreRouteActive;

  useEffect(() => {
    if (!isMoreOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsMoreOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMoreOpen(false);
        moreButtonRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMoreOpen]);

  return (
    <nav
      ref={navRef}
      className="fixed inset-x-0 bottom-4 z-50 px-4 sm:px-6 lg:hidden"
      aria-label="Mobilnavigation"
    >
      <div className="relative mx-auto max-w-md">
        {isMoreOpen && (
          <div
            id="mobile-more-menu"
            role="menu"
            aria-label="Weitere Bereiche"
            className="glass-panel panel-glow motion-pop absolute right-0 bottom-full mb-3 w-56 rounded-[24px] !bg-white/84 p-2 backdrop-blur-3xl dark:!bg-black/72"
          >
            <div className="space-y-1">
              {moreNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    onClick={() => setIsMoreOpen(false)}
                    className={cn(
                      "motion-nav flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-medium transition-all duration-300",
                      "focus-visible:outline-primary focus-visible:outline-2 focus-visible:outline-offset-2",
                      isActive
                        ? "text-text bg-white/85 shadow-sm ring-1 ring-white/70 dark:bg-white/12 dark:ring-white/12"
                        : "text-text-secondary hover:text-text hover:bg-white/55 dark:hover:bg-white/8",
                    )}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <span
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-xl transition-colors duration-300",
                        isActive
                          ? "bg-primary text-white shadow-sm"
                          : "text-text-secondary dark:text-text-secondary bg-white/60 dark:bg-white/8",
                      )}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        <div className="glass-panel panel-glow rounded-[28px] !bg-white/28 px-2 py-2 backdrop-blur-3xl dark:!bg-black/18">
          <div className="flex items-center justify-around gap-1">
            {primaryNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMoreOpen(false)}
                  className={cn(
                    "motion-nav flex flex-1 flex-col items-center justify-center rounded-2xl px-3 py-2 transition-all duration-300",
                    "focus-visible:outline-primary focus-visible:outline-2 focus-visible:outline-offset-2",
                    isActive
                      ? "text-text bg-white/80 shadow-sm ring-1 ring-white/70 dark:bg-white/10 dark:ring-white/12"
                      : "text-text-secondary hover:text-text hover:bg-white/45 dark:hover:bg-white/6",
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span
                    className={cn(
                      "mb-1 flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-300",
                      isActive
                        ? "bg-primary text-white"
                        : "text-text-secondary dark:text-text-secondary bg-white/60 dark:bg-white/8",
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-[11px] font-medium">{item.label}</span>
                </Link>
              );
            })}

            <button
              ref={moreButtonRef}
              type="button"
              onClick={() => setIsMoreOpen((open) => !open)}
              aria-expanded={isMoreOpen}
              aria-haspopup="menu"
              aria-controls="mobile-more-menu"
              className={cn(
                "motion-nav flex flex-1 cursor-pointer flex-col items-center justify-center rounded-2xl px-3 py-2 transition-all duration-300",
                "focus-visible:outline-primary focus-visible:outline-2 focus-visible:outline-offset-2",
                isMoreHighlighted
                  ? "text-text bg-white/80 shadow-sm ring-1 ring-white/70 dark:bg-white/10 dark:ring-white/12"
                  : "text-text-secondary hover:text-text hover:bg-white/45 dark:hover:bg-white/6",
              )}
            >
              <span
                className={cn(
                  "mb-1 flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-300",
                  isMoreHighlighted
                    ? "bg-primary text-white"
                    : "text-text-secondary dark:text-text-secondary bg-white/60 dark:bg-white/8",
                )}
              >
                <MoreHorizontal className="h-5 w-5" />
              </span>
              <span className="text-[11px] font-medium">Mehr</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
