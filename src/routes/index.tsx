import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { ProjectsGrid } from "@/components/portfolio/ProjectsGrid";
import { Bring } from "@/components/portfolio/Bring";
import { Experience } from "@/components/portfolio/Experience";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Zohaib Haider | Full-Stack & AI Software Engineer" },
      {
        name: "description",
        content:
          "Zohaib Haider is a Full-Stack & AI Software Engineer building scalable software, AI products, agentic workflows, RAG, and intelligent business automation.",
      },
      {
        property: "og:title",
        content: "Zohaib Haider | Full-Stack & AI Software Engineer",
      },
      {
        property: "og:description",
        content:
          "Full-stack engineering and AI automation: React, Next.js, Node.js, NestJS, Python, FastAPI, AI agents, RAG, LangGraph, MCP, and n8n.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div id="top">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <ProjectsGrid />
        <Bring />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
