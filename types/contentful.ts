export type Service = {
  id: string;
  title: string;
  description: string;
  category?: string;
  icon?: string;
};

export type Project = {
  id: string;
  title: string;
  slug?: string;
  category: string;
  client?: string;
  description?: string;
  imageUrl?: string;
};

export type Client = {
  id: string;
  name: string;
  logoUrl?: string;
  type?: string;
};

export type Testimonial = {
  id: string;
  name: string;
  designation?: string;
  company?: string;
  content: string;
  photoUrl?: string;
};
