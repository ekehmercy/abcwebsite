import type { Metadata } from "next";
import { pageMetadata, jsonLd } from "@/lib/seo";
import { site } from "@/config/site";
import { publishedRateCards } from "@/config/pricing/published-rates";
import {
  Hero, Problem, Audiences, ConnectedPlatform, ProductExplorer, Workday, SharedProjects, Personas, Enablement, ResourcesTeaser,
  PricingIntro, FinalCta,
} from "@/components/marketing/home-sections";

export const metadata: Metadata = pageMetadata({
  title: "Axtara — Workforce and project operations for construction",
  ogTitle: "Every crew. Every project. One connected operation.",
  description:
    "Axtara connects field workers, supervisors, project managers and finance — verified attendance, approvals, project costs and payroll preparation for construction and project-driven businesses.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: site.name,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          description: site.description,
          publisher: { "@type": "Organization", name: site.parentCompany },
        })}
      />
      <Hero />
      <Problem />
      <Audiences />
      <ConnectedPlatform />
      <ProductExplorer />
      <Workday />
      <SharedProjects />
      <Personas />
      <Enablement />
      <ResourcesTeaser />
      <PricingIntro rateCards={publishedRateCards} />
      <FinalCta />
    </>
  );
}
