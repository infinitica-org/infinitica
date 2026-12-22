import type { Metadata } from "next";

export const origin = "https://www.infinitica.com";
export const legalName = "Infinitica Technology Solutions Private Limited";
export const pages = {
  "/": {
    title: "Infinitica — AI Engineering & Research Company in India",
    description: "Infinitica is an independent AI engineering and research company in India exploring how machines learn, reason and act under uncertainty.",
  },
  "/contact": {
    title: "AI Research & Technology Partnerships — Infinitica",
    description: "Propose a research collaboration, technology partnership or strategic partnership with Infinitica. Find our offices in Bengaluru and Salem, India.",
  },
  "/privacy": {
    title: "Privacy Policy — Infinitica",
    description: "Read how Infinitica Technology Solutions Private Limited handles information collected through this website and how to contact us about privacy.",
  },
  "/terms": {
    title: "Terms & Conditions — Infinitica",
    description: "Read the terms for using Infinitica’s corporate website, including permitted uses, intellectual property and contact information.",
  },
};

export type PagePath = keyof typeof pages;

export function pageMetadata(path: PagePath): Metadata {
  const { title, description } = pages[path];
  const url = origin + path;
  const image = {
    url: origin + (path === "/contact" ? "/share/partner" : "/share/company"),
    width: 1200, height: 630,
    alt: path === "/contact" ? "Partner with Infinitica" : "Infinitica — AI Engineering & Research",
  };
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: "Infinitica", locale: "en_IN", title, description, url, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
