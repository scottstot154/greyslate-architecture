import type { Metadata } from "next";
import { Header, Footer } from "../../components/brand";
import ProjectBrowser from "../../components/project-browser";
import Motion from "../../components/motion";
import { loadPortfolio } from "../../lib/project-store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {title: "Portfolio", description: "Architecture and interior projects by GreySlate."};

export default async function ProjectsPage() {
  const {projects, studio} = await loadPortfolio();
  return <>
    <Header/>
    <main id="main" className="portfolio-page">
      <Motion/>
      <header className="shell portfolio-intro" data-reveal>
        <h1>Portfolio</h1>
        <p>Architecture, interiors and places shaped around how people live, work and gather.</p>
      </header>
      <section className="shell portfolio-work" aria-label="Projects">
        <ProjectBrowser projects={projects}/>
        {projects.some((project) => project.demo) && <p className="sample-note">Illustrative projects and AI-generated imagery for this preview.</p>}
      </section>
    </main>
    <Footer studio={studio}/>
  </>;
}
