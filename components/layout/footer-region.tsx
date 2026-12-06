"use client";

import { Globe } from "lucide-react";
import { getRegion, regions, type RegionCode } from "@/config/regions";
import { site } from "@/config/site";
import { useRegion } from "@/lib/use-region";
import { cn } from "@/lib/cn";

export function FooterRegion({ dark }: { dark?: boolean }) {
  const [code, setCode] = useRegion();
  const region = getRegion(code);
  const entity = region.contractingEntity;
  return (
    <div className="mt-8">
      <label htmlFor="footer-region" className={cn("text-[13px] font-medium", dark ? "text-white/80" : "text-n-900")}>
        Region
      </label>
      <div className="relative mt-2 w-fit">
        <Globe className={cn("pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2", dark ? "text-white/60" : "text-n-500")} aria-hidden="true" />
        <select
          id="footer-region"
          value={code}
          onChange={(e) => setCode(e.target.value as RegionCode)}
          className={cn("h-11 appearance-none rounded-[6px] pl-9 pr-9 text-[14px]", dark ? "bg-transparent text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.25)] hover:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.5)] [&>option]:text-n-900" : "bg-white text-n-800 shadow-[0_0_0_1px_var(--n-200)] hover:shadow-[0_0_0_1px_var(--n-300)]")}
        >
          {regions.map((r) => (
            <option key={r.code} value={r.code}>{r.name}</option>
          ))}
        </select>
        <span aria-hidden="true" className={cn("pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px]", dark ? "text-white/60" : "text-n-500")}>▼</span>
      </div>
      <p className={cn("mt-3 text-[13px] leading-5", dark ? "text-white/55" : "text-n-500")} aria-live="polite">
        {entity?.verified
          ? `In ${region.name}, ${site.name} is offered by ${entity.name}.`
          : `Your contracting entity is confirmed in your order form.`}
      </p>
    </div>
  );
}
