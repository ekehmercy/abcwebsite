import Link from "next/link";
import { footerNav } from "@/config/navigation";
import { appUrls, site } from "@/config/site";
import { Logo } from "./logo";
import { FooterRegion } from "./footer-region";
import { CookiePreferencesButton } from "./cookie-consent";

export function SiteFooter() {
  const linkCls = "text-[14px] text-white/70 transition-colors hover:text-white";
  return (
    <footer className="dark-surface bg-ink-950 text-white">
      <div className="container-x grid gap-12 pb-14 pt-16 lg:grid-cols-[280px_1fr] lg:gap-16 lg:pt-20">
        <div>
          <Logo dark />
          <p className="mt-5 max-w-[280px] text-[14.5px] leading-6 text-white/72">{site.shortDescription}</p>
          <p className="mt-2 text-[13.5px] leading-6 text-white/55">Axtara is a product of {site.parentCompany}.</p>
          <FooterRegion dark />
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 xl:grid-cols-6">
          {footerNav.map((g) => (
            <div key={g.label}>
              <h2 className="t-eyebrow text-white/55">{g.label}</h2>
              <ul className="mt-4 space-y-2.5">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkCls}>{l.label}</Link>
                  </li>
                ))}
                {g.label === "Support" && (
                  <>
                    <li><a href={appUrls.login ?? "/login"} className={linkCls}>Sign In</a></li>
                    <li><CookiePreferencesButton className={linkCls} /></li>
                  </>
                )}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-[13px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.parentCompany}. All rights reserved.</p>
          <p>Product screens on this site use demonstration data.</p>
        </div>
      </div>
    </footer>
  );
}
