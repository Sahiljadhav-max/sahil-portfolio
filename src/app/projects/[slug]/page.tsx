import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { siteName, siteUrl } from "@/lib/site";

import {
  caseStudies,
  getCaseStudy,
} from "@/data/case-studies";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CaseStudyPage } from "@/components/case-studies/case-study-page";

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return caseStudies.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;

  const project = getCaseStudy(slug);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: { index: false, follow: false },
    };
  }

  const title = `${project.title} | Sahil Jadhav`;
  const description = project.overview;
  const projectUrl = siteUrl
    ? `${siteUrl}/projects/${project.slug}`
    : undefined;

  return {
    title,
    description,
    ...(projectUrl
      ? { alternates: { canonical: projectUrl } }
      : {}),
    openGraph: {
      title,
      description,
      siteName,
      type: "website",
      locale: "en_IN",
      ...(projectUrl ? { url: projectUrl } : {}),
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

async function ProjectContent({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  const project = getCaseStudy(slug);

  if (!project) {
    notFound();
  }

  return <CaseStudyPage project={project} />;
}

function ProjectLoading() {
  return (
    <main
      className="mx-auto flex min-h-[70vh] w-full max-w-6xl items-center justify-center px-6"
      role="status"
    >
      <p className="text-sm text-muted">
        Loading project...
      </p>
    </main>
  );
}

export default function ProjectPage({
  params,
}: ProjectPageProps) {
  return (
    <>
      <Navbar />

      <Suspense fallback={<ProjectLoading />}>
        <ProjectContent params={params} />
      </Suspense>

      <Footer />
    </>
  );
}