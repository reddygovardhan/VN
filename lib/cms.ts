import type { Client, Project, Service, Testimonial } from "@/types/contentful";

type ContentfulAsset = {
  fields?: {
    file?: {
      url?: string;
    };
  };
};

type ContentfulEntry = {
  sys?: {
    id?: string;
  };
  fields?: Record<string, unknown>;
};

type ContentfulResponse = {
  items?: ContentfulEntry[];
};

const CMS_SPACE_ID = process.env.CONTENTFUL_SPACE_ID;
const CMS_ENVIRONMENT = process.env.CONTENTFUL_ENVIRONMENT ?? "master";
const CMS_ACCESS_TOKEN = process.env.CONTENTFUL_ACCESS_TOKEN;

const baseUrl =
  CMS_SPACE_ID && CMS_ENVIRONMENT
    ? `https://cdn.contentful.com/spaces/${CMS_SPACE_ID}/environments/${CMS_ENVIRONMENT}`
    : "";

export const fallbackServices: Service[] = [
  {
    id: "service-1",
    title: "Govt Solutions",
    description:
      "Digitization, workflow automation, and citizen-centric service platforms.",
    category: "govt"
  },
  {
    id: "service-2",
    title: "IT & Software",
    description:
      "Scalable web systems, integrations, dashboards, and secure architecture.",
    category: "it"
  },
  {
    id: "service-3",
    title: "Media",
    description:
      "Strategic communication, creative production, and public messaging systems.",
    category: "media"
  },
  {
    id: "service-4",
    title: "Consultancy",
    description:
      "Advisory support for policy execution, procurement, and modernization programs.",
    category: "consultancy"
  }
];

export const fallbackProjects: Project[] = [
  {
    id: "project-1",
    title: "Smart Citizen Desk",
    category: "Government Platform",
    imageUrl: "/images/project-citizen-desk.jpg"
  },
  {
    id: "project-2",
    title: "Integrated ERP Suite",
    category: "Enterprise Software",
    imageUrl: "/images/project-erp-suite.jpg"
  },
  {
    id: "project-3",
    title: "Campaign Operations Hub",
    category: "Media & Analytics",
    imageUrl: "/images/project-media-hub.jpg"
  }
];

export const fallbackClients: Client[] = [
  { id: "client-1", name: "Telangana Govt.", type: "government" },
  { id: "client-2", name: "MCUD, Telangana Govt.", type: "government" },
  { id: "client-3", name: "ATC's Telangana Govt.", type: "government" },
  { id: "client-4", name: "TOMCOM", type: "government" },
  { id: "client-5", name: "Janavaani", type: "corporate" },
  { id: "client-6", name: "Mediflo", type: "corporate" },
  { id: "client-7", name: "Swan Mail", type: "corporate" },
  { id: "client-8", name: "QRBee", type: "corporate" },
  { id: "client-9", name: "Whatsapp Flow", type: "corporate" },
  { id: "client-10", name: "News Intel", type: "corporate" },
  { id: "client-11", name: "Rest Flow", type: "corporate" },
  { id: "client-12", name: "1Medihub", type: "corporate" }
];

export const fallbackTestimonials: Testimonial[] = [
  {
    id: "testimonial-1",
    content:
      "The platform modernization improved departmental workflows and citizen response times.",
    name: "Program Director",
    designation: "State Initiative"
  },
  {
    id: "testimonial-2",
    content:
      "VNC delivered high-quality execution with strong governance and reporting discipline.",
    name: "Operations Lead",
    designation: "Public Sector Partner"
  },
  {
    id: "testimonial-3",
    content:
      "A reliable consulting team with practical technical depth and clear accountability.",
    name: "CIO",
    designation: "Enterprise Client"
  }
];

function asString(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function toAssetUrl(value: unknown): string | undefined {
  const maybeAsset = value as ContentfulAsset | undefined;
  const raw = maybeAsset?.fields?.file?.url;
  if (!raw) return undefined;
  return raw.startsWith("//") ? `https:${raw}` : raw;
}

async function fetchContentfulEntries(
  contentType: string,
  limit = 20
): Promise<ContentfulEntry[]> {
  if (!baseUrl || !CMS_ACCESS_TOKEN) return [];

  const params = new URLSearchParams({
    content_type: contentType,
    limit: String(limit),
    include: "2"
  });

  const res = await fetch(`${baseUrl}/entries?${params.toString()}`, {
    headers: {
      Authorization: `Bearer ${CMS_ACCESS_TOKEN}`
    },
    next: { revalidate: 60 }
  });

  if (!res.ok) {
    return [];
  }

  const data = (await res.json()) as ContentfulResponse;
  return data.items ?? [];
}

export async function getServices(): Promise<Service[]> {
  const items = await fetchContentfulEntries("services", 8);
  if (!items.length) return fallbackServices;

  const mapped = items
    .map((item): Service | null => {
      const fields = item.fields ?? {};
      const title = asString(fields.title);
      const description = asString(fields.description);
      if (!title || !description) return null;

      return {
        id: item.sys?.id ?? title,
        title,
        description,
        category: asString(fields.category),
        icon: asString(fields.icon)
      };
    })
    .filter((item): item is Service => item !== null);

  return mapped.length ? mapped : fallbackServices;
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const items = await fetchContentfulEntries("projects", 6);
  if (!items.length) return fallbackProjects;

  const mapped = items
    .map((item): Project | null => {
      const fields = item.fields ?? {};
      const title = asString(fields.title);
      const category = asString(fields.category);
      if (!title || !category) return null;

      return {
        id: item.sys?.id ?? title,
        title,
        category,
        slug: asString(fields.slug),
        client: asString(fields.client),
        description: asString(fields.description),
        imageUrl: toAssetUrl(fields.image)
      };
    })
    .filter((item): item is Project => item !== null);

  return mapped.length ? mapped : fallbackProjects;
}

export async function getClients(): Promise<Client[]> {
  const items = await fetchContentfulEntries("clients", 12);
  if (!items.length) return fallbackClients;

  const mapped = items
    .map((item): Client | null => {
      const fields = item.fields ?? {};
      const name = asString(fields.name);
      if (!name) return null;

      return {
        id: item.sys?.id ?? name,
        name,
        type: asString(fields.type),
        logoUrl: toAssetUrl(fields.logo)
      };
    })
    .filter((item): item is Client => item !== null);

  return mapped.length ? mapped : fallbackClients;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const items = await fetchContentfulEntries("testimonials", 6);
  if (!items.length) return fallbackTestimonials;

  const mapped = items
    .map((item): Testimonial | null => {
      const fields = item.fields ?? {};
      const name = asString(fields.name);
      const content = asString(fields.content);
      if (!name || !content) return null;

      return {
        id: item.sys?.id ?? name,
        name,
        content,
        designation: asString(fields.designation),
        company: asString(fields.company),
        photoUrl: toAssetUrl(fields.photo)
      };
    })
    .filter((item): item is Testimonial => item !== null);

  return mapped.length ? mapped : fallbackTestimonials;
}
