"use client";
import { contactQuelleOnly } from "@/lib/build-contact-url";

import { LeistungenMegaMenu } from "@/components/layout/LeistungenMegaMenu";
import { Button } from "@/components/ui/Button";
import {
  isLeistungenNavActive,
  isMainNavLinkActive,
  leistungenMegaMenu,
  navLinks,
  siteConfig,
  type NavLink,
} from "@/data/site";
import { cn } from "@/lib/cn";
import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

function hasMegaMenu(
  item: NavLink,
): item is NavLink & { megaMenu: "leistungen" } {
  return "megaMenu" in item && item.megaMenu === "leistungen";
}

function useLeistungenDropdown(
  open: boolean,
  setOpen: (value: boolean) => void,
) {
  const openedAt = useRef(0);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  const openMenu = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    if (!open) openedAt.current = Date.now();
    setOpen(true);
  };

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      setOpen(false);
    }, 140);
  };

  const toggleClick = () => {
    if (open && Date.now() - openedAt.current < 350) return;
    if (open) {
      setOpen(false);
      return;
    }
    openedAt.current = Date.now();
    setOpen(true);
  };

  const close = () => setOpen(false);

  return { openMenu, scheduleClose, toggleClick, close };
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [leistungenOpen, setLeistungenOpen] = useState(false);
  const [mobileLeistungenOpen, setMobileLeistungenOpen] = useState(false);
  const menuId = useId();
  const headerRef = useRef<HTMLElement>(null);

  const leistungenDropdown = useLeistungenDropdown(
    leistungenOpen,
    setLeistungenOpen,
  );

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileLeistungenOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Menü nach Navigation (inkl. Browser-Zurück) schließen
    // eslint-disable-next-line react-hooks/set-state-in-effect -- bewusster Reset bei pathname-Wechsel
    setMobileOpen(false);
    setMobileLeistungenOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen && !leistungenOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setMobileLeistungenOpen(false);
        setLeistungenOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, leistungenOpen]);

  useEffect(() => {
    if (!leistungenOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        setLeistungenOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [leistungenOpen]);

  const navItemClass =
    "inline-flex items-center gap-1 rounded-md px-4 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus";

  const leistungenActive = isLeistungenNavActive(pathname);

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 border-b border-border bg-bg transition-[padding,box-shadow] duration-300",
        mobileOpen && "z-[90]",
        scrolled && "shadow-[0_1px_0_0_var(--color-border)]",
      )}
      onMouseLeave={leistungenDropdown.scheduleClose}
    >
      <div
        className={cn(
          "site-container flex items-center justify-between gap-4 transition-[min-height] duration-300",
          scrolled ? "min-h-[3.75rem]" : "min-h-[4.25rem]",
          "lg:grid lg:grid-cols-[1fr_auto_1fr]",
        )}
      >
        <Link
          href="/"
          className="font-display text-xl font-semibold tracking-tight text-ink transition-colors duration-150 hover:text-brand lg:justify-self-start"
        >
          {siteConfig.name}
        </Link>

        <nav
          className="hidden items-center justify-center gap-0.5 lg:flex"
          aria-label="Hauptnavigation"
        >
          {navLinks.map((item) => {
            if (hasMegaMenu(item)) {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={leistungenDropdown.openMenu}
                >
                  <button
                    type="button"
                    className={cn(
                      navItemClass,
                      "nav-primary-link",
                      (leistungenOpen || leistungenActive) &&
                        "text-ink shadow-[inset_0_-2px_0_0_var(--color-brand)]",
                    )}
                    aria-expanded={leistungenOpen}
                    aria-haspopup="menu"
                    data-active={leistungenActive || leistungenOpen}
                    onClick={leistungenDropdown.toggleClick}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "size-4 text-ink-subtle transition-transform duration-200",
                        leistungenOpen && "rotate-180",
                      )}
                      aria-hidden
                    />
                  </button>
                </div>
              );
            }

            const active = isMainNavLinkActive(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(navItemClass, "nav-primary-link")}
                data-active={active}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 lg:justify-self-end">
          <div className="hidden lg:block">
            <Button
              href={contactQuelleOnly("startseite")}
              variant="primary"
              size={scrolled ? "sm" : "md"}
              className="nav-header-cta px-6"
            >
              Kostenloses Erstgespräch
            </Button>
          </div>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-md text-ink transition-colors hover:bg-bg-soft lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls={menuId}
            aria-label={mobileOpen ? "Menü schließen" : "Menü öffnen"}
            onClick={() => {
              setMobileOpen((v) => {
                if (v) setMobileLeistungenOpen(false);
                return !v;
              });
            }}
          >
            {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <LeistungenMegaMenu
        open={leistungenOpen}
        onClose={leistungenDropdown.close}
        onNavigate={() => setLeistungenOpen(false)}
      />

      {mobileOpen ? (
        <div
          id={menuId}
          className="border-t border-border bg-bg lg:hidden"
        >
          <nav
            className="site-container flex max-h-[calc(100dvh-4rem)] flex-col gap-0 overflow-y-auto overflow-x-hidden py-4"
            aria-label="Mobile Navigation"
          >
            {navLinks.map((item) => {
              if (hasMegaMenu(item)) {
                const active = leistungenActive;

                return (
                  <div key={item.href} className="border-b border-border py-3">
                    <button
                      type="button"
                      className={cn(
                        "flex w-full items-center justify-between gap-4 py-2 text-left text-base font-semibold",
                        active ? "text-brand" : "text-ink",
                      )}
                      aria-expanded={mobileLeistungenOpen}
                      onClick={() =>
                        setMobileLeistungenOpen((v) => !v)
                      }
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "size-5 shrink-0 text-ink-subtle transition-transform duration-200",
                          mobileLeistungenOpen && "rotate-180",
                        )}
                        aria-hidden
                      />
                    </button>

                    {mobileLeistungenOpen ? (
                      <div className="mt-2 space-y-5 pb-2">
                        {leistungenMegaMenu.columns.map((column) => (
                          <div key={column.title}>
                            <p className="nav-mega-category">{column.title}</p>
                            <ul className="mt-2 space-y-0.5">
                              {column.links.map((link) => (
                                <li key={`${link.href}-${link.label}`}>
                                  <Link
                                    href={link.href}
                                    onClick={closeMobile}
                                    className="block rounded-md py-2.5 text-base font-medium text-ink transition-colors hover:text-brand"
                                  >
                                    {link.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        <Link
                          href="/leistungen"
                          onClick={closeMobile}
                          className="inline-flex text-sm font-semibold text-brand"
                        >
                          Alle Leistungen ansehen →
                        </Link>
                      </div>
                    ) : null}
                  </div>
                );
              }

              const active = isMainNavLinkActive(pathname, item.href);

              return (
                <div key={item.href} className="border-b border-border py-3">
                  <Link
                    href={item.href}
                    className={cn(
                      "block py-2 text-base font-semibold",
                      active ? "text-brand" : "text-ink",
                    )}
                    aria-current={active ? "page" : undefined}
                    onClick={closeMobile}
                  >
                    {item.label}
                  </Link>
                </div>
              );
            })}

            <div className="pt-5 pb-2">
              <Button
                href={contactQuelleOnly("startseite")}
                variant="primary"
                size="lg"
                className="nav-header-cta w-full"
                onClick={closeMobile}
              >
                Kostenloses Erstgespräch
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}