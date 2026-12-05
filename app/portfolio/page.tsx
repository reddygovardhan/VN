import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import PageHero from "@/components/layout/PageHero";
import CTABanner from "@/components/sections/CTABanner";
import PortfolioGallery from "@/components/sections/PortfolioGallery";
import Section from "@/components/ui/Section";
import { getFeaturedProjects } from "@/lib/cms";
import type { Project } from "@/types/contentful";

export const metadata: Metadata = {
  title: "Portfolio | Vijaya Nainika Consulting Pvt. Ltd.",
  description:
    "Browse Vijaya Nainika Consulting's portfolio of government platforms, enterprise software, and media campaigns."
};

const showcaseExtras: Project[] = [
  {
    id: "portfolio-extra-1",
    title: "Citizen Service Unified Portal",
    category: "Government Platform",
    client: "State Municipal Administration",
    imageUrl: "/images/project-citizen-desk.jpg",
    description:
      "Single-window digital service delivery with role-based approvals and real-time status tracking."
  },
  {
    id: "portfolio-extra-2",
    title: "Supply Chain & Inventory Console",
    category: "Enterprise Software",
    client: "Infrastructure Partner",
    imageUrl: "/images/project-erp-suite.jpg",
    description:
      "Multi-warehouse tracking, automated reorder thresholds, and executive KPI reporting."
  },
  {
    id: "portfolio-extra-3",
    title: "Public Awareness Digital Suite",
    category: "Media & Analytics",
    client: "Public Sector Initiative",
    imageUrl: "/images/project-media-hub.jpg",
    description:
      "Multilingual outreach assets, regional distribution planning, and engagement dashboards."
  }
];

export default async function PortfolioPage() {
  const cmsProjects = await getFeaturedProjects();
  const combinedProjects: Project[] = [
    ...cmsProjects,
    ...showcaseExtras.filter(
      (extra) => !cmsProjects.some((existing) => existing.title === extra.title)
    )
  ];

  return (
    <main>
      <Header />
      <PageHero
        eyebrow="Portfolio"
        title="Case Studies & Delivered Work"
        description="Explore our work across public-sector digitization, enterprise software engineering, and strategic media communications."
      />

      <Section>
        <PortfolioGallery projects={combinedProjects} />
      </Section>

      <CTABanner />
      <Footer />
    </main>
  );
}
