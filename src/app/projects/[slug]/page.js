// ─── Dynamic Route: /projects/[slug] ────────────────────────────────────────
// This is a SERVER COMPONENT that uses:
// - generateStaticParams: Pre-builds pages at build time (SSG)
// - generateMetadata: Dynamically generates SEO meta tags per project

import { PROJECTS } from "@/data";
import { notFound } from "next/navigation";
import ProjectDetailClient from "./ProjectDetailClient";

// ─── generateStaticParams: SSG for all project pages ────────────────────────
// Next.js calls this at build time to know which [slug] values to pre-render.
// Each project page will be static HTML — instant loading, zero server cost.
export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

// ─── generateMetadata: Dynamic SEO per project page ─────────────────────────
// Each project page gets unique <title>, <meta description>, OpenGraph tags.
// Search engines see fully optimized metadata for every project.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} | Anshik Thakur`,
      description: project.description,
      type: "article",
    },
    twitter: {
      card: "summary",
      title: project.title,
      description: project.description,
    },
  };
}

// ─── Server Component Page ──────────────────────────────────────────────────
// This runs on the server. It finds the project data and passes it to the
// client component for interactive rendering.
export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  // Pass plain data to the client component (Server → Client boundary)
  return <ProjectDetailClient project={project} />;
}
