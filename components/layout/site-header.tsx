"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ArrowUpRight, ChevronDown, Globe, Menu, X } from "lucide-react";
import { platformMenu, platformMore, industriesMenu, rolesMenu, resourcesMenu, solutionsMenu, type NavLink } from "@/config/navigation";
import { regions, type RegionCode } from "@/config/regions";
import { useRegion } from "@/lib/use-region";
import { appUrls } from "@/config/site";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { track } from "@/lib/analytics";
import { Logo } from "./logo";

type MenuId = "platform" | "solutions" | "industries" | "resources";

function MenuLink({ link, onNavigate }: { link: NavLink; onNavigate: () => void }) {
  const external = /^https?:/.test(link.href);
  const inner = (
    <>
      <span className="flex items-center gap-1 text-[14.5px] font-semibold text-ink-950 group-hover:text-brand-800">
        {link.label}
        {external && <ArrowUpRight className="size-3.5 text-n-400" aria-hidden="true" />}
      </span>
      {link.description && <span className="mt-0.5 block text-[13px] leading-5 text-n-500">{link.description}</span>}
    </>
  );
  const cls = "group block rounded-[6px] px-3 py-2.5 outline-offset-0 transition-colors hover:bg-n-25 focus-visible:bg-n-25";
  return external ? (
    <a href={link.href} onClick={onNavigate} className={cls} target="_blank" rel="noopener noreferrer">{inner}</a>
  ) : (
    <Link href={link.href} onClick={onNavigate} className={cls}>{inner}</Link>
  );
}

function GroupLabel({ children }: { children: ReactNode }) {
  return <p className="t-eyebrow px-3 pb-2 pt-1 text-n-500">{children}</p>;
}

function Panel({ id, children, wide }: { id: string; children: ReactNode; wide?: boolean }) {
  return (
    <div
      id={id}
      className={cn(
        "absolute top-full z-50 mt-3 rounded-[8px] bg-white p-3 shadow-[0_0_0_1px_var(--n-150),0_16px_40px_-16px_rgb(2_16_43/0.18)] anim-fade",
        wide ? "left-0 w-[min(1000px,calc(100vw-48px))]" : "left-1/2 w-[400px] -translate-x-1/2",
      )}
    >
      {children}
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const triggers = useRef<Partial<Record<MenuId, HTMLButtonElement | null>>>({});
  const hoverTimer = useRef<number | undefined>(undefined);
  const hoverOpenedAt = useRef(0);
  const pathname = usePathname();
  const uid = useId();

  const close = useCallback((refocus?: MenuId | null) => {
    setOpen(null);
    if (refocus) triggers.current[refocus]?.focus();
  }, []);

  useEffect(() => {
    setOpen(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") close(open);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const onTriggerKey = (id: MenuId) => (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(id);
      requestAnimationFrame(() => document.querySelector<HTMLAnchorElement>(`#${CSS.escape(`${uid}-${id}`)} a`)?.focus());
    }
  };

  const onPanelKey = (id: MenuId) => (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const links = Array.from(e.currentTarget.querySelectorAll<HTMLAnchorElement>("a"));
    const i = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (i === -1) return;
    e.preventDefault();
    links[(i + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length]?.focus();
    void id;
  };

  const trigger = (id: MenuId, label: string) => (
    <button
      ref={(el) => {
        triggers.current[id] = el;
      }}
      type="button"
      aria-expanded={open === id}
      aria-controls={`${uid}-${id}`}
      onClick={() => {
        // A click immediately after hover-open should keep the menu open, not toggle it shut.
        if (Date.now() - hoverOpenedAt.current < 400) return;
        setOpen((o) => (o === id ? null : id));
      }}
      onKeyDown={onTriggerKey(id)}
      onMouseEnter={() => {
        window.clearTimeout(hoverTimer.current);
        hoverTimer.current = window.setTimeout(() => {
          setOpen((o) => {
            if (o !== id) hoverOpenedAt.current = Date.now();
            return id;
          });
        }, 90);
      }}
      className={cn(
        "inline-flex h-9 items-center gap-1 rounded-[6px] px-3 text-[14.5px] font-medium transition-colors",
        open === id ? "text-ink-950" : "text-n-700 hover:text-ink-950",
      )}
    >
      {label}
      <ChevronDown className={cn("size-3.5 transition-transform duration-200", open === id && "rotate-180")} aria-hidden="true" />
    </button>
  );

  const onNavigate = () => setOpen(null);
  const resourceLinks = withAcademy(resourcesMenu);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 bg-n-25 transition-shadow duration-200",
        scrolled || open ? "shadow-[0_1px_0_var(--n-150)]" : "shadow-none",
      )}
    >
      <div className="container-x flex h-[72px] items-center gap-8">
        <Link href="/" aria-label="Axtara home" className="shrink-0 rounded-md">
          <Logo />
        </Link>

        <nav
          ref={navRef}
          aria-label="Main"
          className="relative hidden flex-1 items-center gap-0 lg:flex"
          onMouseLeave={() => {
            window.clearTimeout(hoverTimer.current);
            hoverTimer.current = window.setTimeout(() => setOpen(null), 160);
          }}
          onMouseEnter={() => window.clearTimeout(hoverTimer.current)}
        >
          <div>
            {trigger("platform", "Platform")}
            {open === "platform" && (
              <div onKeyDown={onPanelKey("platform")}>
                <Panel id={`${uid}-platform`} wide>
                  <div className="grid grid-cols-[1fr_1fr_1fr_260px] gap-2">
                    {platformMenu.map((g) => (
                      <div key={g.label} className="py-1">
                        <GroupLabel>{g.label}</GroupLabel>
                        <ul>
                          {g.links.map((l) => (
                            <li key={l.label}><MenuLink link={l} onNavigate={onNavigate} /></li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <div className="rounded-[6px] bg-n-25 py-1">
                      <GroupLabel>See how it connects</GroupLabel>
                      <ul>
                        {platformMore.map((l) => (
                          <li key={l.href}><MenuLink link={{ ...l, description: undefined }} onNavigate={onNavigate} /></li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Panel>
              </div>
            )}
          </div>
          <div className="relative">
            {trigger("industries", "Who It’s For")}
            {open === "industries" && (
              <div onKeyDown={onPanelKey("industries")}>
                <Panel id={`${uid}-industries`}>
                  <GroupLabel>Businesses</GroupLabel>
                  <ul>{industriesMenu.map((l) => <li key={l.href}><MenuLink link={l} onNavigate={onNavigate} /></li>)}</ul>
                  <div className="mt-2 border-t border-n-150 pt-3">
                    <GroupLabel>Teams</GroupLabel>
                    <ul>{rolesMenu.map((l) => <li key={l.href}><MenuLink link={l} onNavigate={onNavigate} /></li>)}</ul>
                  </div>
                </Panel>
              </div>
            )}
          </div>
          {(
            [
              ["solutions", "Solutions", solutionsMenu],
              ["resources", "Resources", resourceLinks],
            ] as const
          ).map(([id, label, links]) => (
            <div key={id} className="relative">
              {trigger(id, label)}
              {open === id && (
                <div onKeyDown={onPanelKey(id)}>
                  <Panel id={`${uid}-${id}`}>
                    <ul>{links.map((l) => <li key={l.href + l.label}><MenuLink link={l} onNavigate={onNavigate} /></li>)}</ul>
                  </Panel>
                </div>
              )}
            </div>
          ))}
          {[["/partners", "Partners"], ["/pricing", "Pricing"]].map(([href, label]) => (
            <Link key={href} href={href} className={cn("inline-flex h-9 items-center rounded-[6px] px-3 text-[14.5px] font-medium transition-colors hover:text-ink-950", pathname === href ? "text-ink-950" : "text-n-700")} aria-current={pathname === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <HeaderRegion />
          <a href={appUrls.login ?? "/login"} className="hidden h-9 items-center rounded-[6px] px-3 text-[14.5px] font-medium text-n-700 hover:text-ink-950 sm:inline-flex">
            Sign In
          </a>
          <Link href="/demo" onClick={() => track("demo_cta_clicked", { location: "header" })} className={buttonClass("primary", "sm", "hidden sm:inline-flex")}>
            Request a Demo
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-[6px] text-n-800 hover:bg-n-100 lg:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}

function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [section, setSection] = useState<string | null>("Platform");

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("button, a")?.focus();
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const f = Array.from(panelRef.current.querySelectorAll<HTMLElement>("a, button"));
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      prev?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const groups: { label: string; links: NavLink[] }[] = [
    { label: "Platform", links: [...platformMore.slice(0, 1), ...platformMenu.flatMap((g) => g.links).filter((l) => !l.href.includes("#")), ...platformMore.slice(1)] },
    { label: "Who It’s For", links: [...industriesMenu, ...rolesMenu] },
    { label: "Solutions", links: solutionsMenu },
    { label: "Resources", links: withAcademy(resourcesMenu) },
  ];

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Site navigation" id="mobile-nav">
      <div className="absolute inset-0 bg-ink-950/30 anim-fade" onClick={onClose} aria-hidden="true" />
      <div ref={panelRef} className="absolute inset-y-0 right-0 flex w-full max-w-[420px] flex-col bg-n-25 shadow-2xl" style={{ animation: "fade-in 260ms var(--ease-out) both" }}>
        <div className="flex h-[72px] shrink-0 items-center justify-between px-5">
          <Link href="/" onClick={onClose} aria-label="Axtara home"><Logo /></Link>
          <button type="button" onClick={onClose} className="inline-flex h-11 items-center gap-1.5 rounded-[6px] px-3 text-[14.5px] font-medium text-n-800 hover:bg-n-100" aria-label="Close menu">
            Close
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 pb-6">
          {groups.map((g) => {
            const expanded = section === g.label;
            return (
              <div key={g.label} className="border-b border-n-150">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setSection(expanded ? null : g.label)}
                  className="flex w-full items-center justify-between py-4 text-left text-[17px] font-medium text-n-900"
                >
                  {g.label}
                  <ChevronDown className={cn("size-4 text-n-500 transition-transform", expanded && "rotate-180")} aria-hidden="true" />
                </button>
                {expanded && (
                  <ul className="pb-3">
                    {g.links.map((l) => (
                      <li key={l.href + l.label}>
                        <a href={l.href} onClick={onClose} className="flex min-h-11 items-center rounded-[6px] px-1 py-2 text-[15.5px] text-n-700 hover:bg-n-50">
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
          <Link href="/partners" onClick={onClose} className="flex border-b border-n-150 py-4 text-[17px] font-medium text-n-900">Partners</Link>
          <Link href="/pricing" onClick={onClose} className="flex border-b border-n-150 py-4 text-[17px] font-medium text-n-900">Pricing</Link>
          <a href={appUrls.login ?? "/login"} className="flex border-b border-n-150 py-4 text-[17px] font-medium text-n-900">Sign In</a>
        </nav>
        <div className="border-t border-n-150 p-5">
          <Link href="/demo" onClick={() => { track("demo_cta_clicked", { location: "mobile-nav" }); onClose(); }} className={buttonClass("primary", "lg", "w-full")}>
            Request a Demo
          </Link>
        </div>
      </div>
    </div>
  );
}

/** Adds the Axtara Academy link to Resources when its URL is configured. */
function withAcademy(links: NavLink[]): NavLink[] {
  if (!appUrls.academy) return links;
  const i = links.findIndex((l) => l.label === "Product Guides");
  const academy: NavLink = { label: "Axtara Academy", href: appUrls.academy, description: "Free product training and certificates" };
  return [...links.slice(0, i + 1), academy, ...links.slice(i + 1)];
}

/** Compact region selector (same setting as the footer). */
function HeaderRegion() {
  const [code, setCode] = useRegion();
  return (
    <label className="relative hidden h-9 items-center xl:inline-flex">
      <span className="sr-only">Region</span>
      <Globe className="pointer-events-none absolute left-2.5 size-4 text-n-500" aria-hidden="true" />
      <select
        value={code}
        onChange={(e) => setCode(e.target.value as RegionCode)}
        className="h-9 appearance-none rounded-[6px] bg-transparent pl-8 pr-6 text-[14px] font-medium text-n-700 hover:text-ink-950"
      >
        {regions.map((r) => <option key={r.code} value={r.code}>{r.name}</option>)}
      </select>
      <ChevronDown className="pointer-events-none absolute right-1.5 size-3.5 text-n-500" aria-hidden="true" />
    </label>
  );
}
