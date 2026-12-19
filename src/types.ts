import type { CSSProperties } from "react";

export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
};

export type Project = {
  slug: string;
  index: string;
  eyebrow: string;
  title: string;
  years: string;
  summary: string;
  homeNote: string;
  role: string;
  status: string;
  outcome: string;
  trace: {
    label: string;
    value: string;
  }[];
  heroImage: GalleryImage;
  heroImagePosition?: string;
  cardImage?: GalleryImage;
  cardImagePosition?: string;
  focus: string[];
  story: {
    title: string;
    body: string;
  }[];
  outcomes: string[];
  gallery: GalleryImage[];
  links?: {
    label: string;
    href: string;
  }[];
};

export type MusicMilestone = {
  title: string;
  year: string;
  note: string;
  image: GalleryImage;
};

export type ExperienceItem = {
  title: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  points: (string | (string | { label: string; href: string })[])[];
};

export type StaggerStyle = CSSProperties & {
  "--stagger-index": number;
};
