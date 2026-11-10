import { Metadata } from "next";
import { getPortfolioData } from "@/lib/data-store";
import PortfolioHome from "@/components/PortfolioHome";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPortfolioData();
  const { profile } = data;

  return {
    title: `${profile.name} | ${profile.title}`,
    description: `${profile.headline} - ${profile.subheadline}`,
    keywords: [
      "Anubhav Singh",
      "Anubhav Singh AI/ML Engineer",
      "Anubhav Singh Developer",
      "Generative AI Developer India",
      "Machine Learning Engineer",
      "AI Engineer Portfolio",
      "LangGraph",
      "RAG Systems",
      "Agentic AI",
      "Multimodal AI",
      "IIT Madras Data Science",
    ],
    authors: [{ name: profile.name, url: profile.github_url }],
    creator: profile.name,
    openGraph: {
      type: "website",
      locale: "en_US",
      url: "https://anubhavsingh.dev",
      title: `${profile.name} | ${profile.title}`,
      description: profile.subheadline,
      siteName: `${profile.name} Portfolio`,
      images: [
        {
          url: "/anubhavpic.jpeg",
          width: 800,
          height: 800,
          alt: profile.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${profile.name} | ${profile.title}`,
      description: profile.subheadline,
      creator: "@anubhavspeaks",
      images: ["/anubhavpic.jpeg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function Page() {
  const data = await getPortfolioData();

  // Public data: filter out unpublished items
  const publicData = {
    ...data,
    projects: data.projects.filter((p) => p.is_published),
    experiences: data.experiences.filter((e) => e.is_published),
    inquiries: [],
  };

  // Structured Data (JSON-LD) for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: publicData.profile.name,
    jobTitle: "AI/ML Engineer & GenAI Developer",
    description: publicData.profile.subheadline,
    url: "https://anubhavsingh.dev",
    sameAs: [
      publicData.profile.github_url,
      publicData.profile.linkedin_url,
      publicData.profile.twitter_url,
    ].filter(Boolean),
    alumniOf: [
      {
        "@type": "EducationalOrganization",
        name: "KIET Group of Institutions, Ghaziabad",
      },
      {
        "@type": "EducationalOrganization",
        name: "Indian Institute of Technology Madras (IIT Madras)",
      },
    ],
    knowsAbout: [
      "Artificial Intelligence",
      "Generative AI",
      "Agentic AI",
      "Multimodal RAG",
      "Machine Learning",
      "FastAPI",
      "Python",
      "Docker",
      "MLOps",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PortfolioHome initialData={publicData} />
    </>
  );
}

