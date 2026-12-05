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
  },
  {
    id: "portfolio-extra-4",
    title: "Janavaani",
    category: "Media & Analytics",
    client: "News Portal — Delivered",
    imageUrl: "/images/project-media-hub.jpg",
    description:
      "Digital news portal delivering breaking stories, editorial workflows, and multi-category reader engagement."
  },
  {
    id: "portfolio-extra-5",
    title: "Mediflo",
    category: "Healthcare Software",
    client: "HMS Application — In Production",
    imageUrl: "/images/project-erp-suite.jpg",
    description:
      "Comprehensive Hospital Management System covering appointments, EHR, pharmacy, lab, and billing operations."
  },
  {
    id: "portfolio-extra-6",
    title: "Swan Mail",
    category: "Enterprise Software",
    client: "Business Email Service — Delivered",
    imageUrl: "/images/project-erp-suite.jpg",
    description:
      "Enterprise business email platform with custom domain mailboxes, contact gateway APIs, and automated replies."
  },
  {
    id: "portfolio-extra-7",
    title: "QRBee",
    category: "Enterprise Software",
    client: "QR Generator — Delivered",
    imageUrl: "/images/project-erp-suite.jpg",
    description:
      "Fast QR code generator platform for businesses, events, digital menus, and trackable campaign links."
  },
  {
    id: "portfolio-extra-8",
    title: "Whatsapp Flow",
    category: "Enterprise Software",
    client: "WhatsApp Business Cloud API — In Production",
    imageUrl: "/images/project-media-hub.jpg",
    description:
      "WhatsApp Business Cloud API application enabling interactive message flows, notifications, and CRM triggers."
  },
  {
    id: "portfolio-extra-9",
    title: "News Intel",
    category: "Media & Analytics",
    client: "Worldwide News API Platform — Delivered",
    imageUrl: "/images/project-media-hub.jpg",
    description:
      "Worldwide news intelligence and updated API platform delivering structured, real-time global feeds."
  },
  {
    id: "portfolio-extra-10",
    title: "Rest Flow",
    category: "Enterprise Software",
    client: "Restaurant Billing Application — In Production",
    imageUrl: "/images/project-erp-suite.jpg",
    description:
      "Point-of-sale and restaurant billing application managing dine-in orders, KOT, inventory, and daily reports."
  },
  {
    id: "portfolio-extra-11",
    title: "1Medihub",
    category: "Healthcare Software",
    client: "Health Application — Delivered",
    imageUrl: "/images/project-citizen-desk.jpg",
    description:
      "Integrated health application connecting patients with consultations, diagnostics, and medical records."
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
