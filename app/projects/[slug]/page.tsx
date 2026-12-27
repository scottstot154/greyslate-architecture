import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowUpLeft } from "lucide-react";
import { Header, Footer } from "../../../components/brand";
import ProjectGallery from "../../../components/project-gallery";
import { loadPortfolio } from "../../../lib/project-store";
import { projectDate } from "../../../lib/portfolio";

export const dynamic = "force-dynamic";
type Params = { params: Promise<{slug: string}> };

export async function generateMetadata({params}: Params): Promise<Metadata> {
  const {slug} = await params;
  const {projects} = await loadPortfolio();
  const project = projects.find((item) => item.slug === slug);
  return project ? {title: project.title, description: project.summary} : {title: "Project not found"};
}

export default async function ProjectPage({params}: Params) {
  const {slug} = await params;
  const {projects, studio} = await loadPortfolio();
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const updates = [...project.updates].sort((a, b) => b.date.localeCompare(a.date));
  const details = {
    "Project name": project.title,
    Year: project.year,
    ...(project.builtUpArea ? {"Built-up area": project.builtUpArea} : {}),
    Location: project.location,
    Typology: project.category,
    ...(project.credit ? {Credit: project.credit} : {}),
  };

  return <>
    <Header/>
    <main id="main" className="case-page">
      <section className="shell case-opening">
        <div className="case-copy">
          <a className="case-back" href="/projects" aria-label="Back to portfolio" title="Back to portfolio"><ArrowUpLeft/></a>
          <dl>{Object.entries(details).map(([label, value]) => <div key={label}><dt>{label}:</dt><dd>{value}</dd></div>)}</dl>
          <div className="case-description"><p>{project.summary}</p>
            {project.story.split(/\n\s*\n/).map((part, i) => <p key={i}>{part}</p>)}
          </div>
        </div>
        <figure className="case-cover"><img src={project.cover.src} alt={project.cover.alt} fetchPriority="high"/></figure>
      </section>
      {project.gallery.length > 0 && <section className="shell section case-gallery">
        <ProjectGallery photos={project.gallery}/>
      </section>}
      {updates.length > 0 && <section id="progress" className="shell section journal-section">
        <p className="eyebrow"><span/> PROJECT JOURNAL</p><h2>Progress updates</h2>
        <div className="journal-list">
          {updates.map((update, index) => <article key={`${update.date}-${index}`} className="journal-row">
            <time dateTime={update.date}>{projectDate(update.date)}</time>
            <div><h3>{update.title}</h3><p>{update.note}</p></div>
            {update.image && <figure className="journal-image"><img src={update.image.src} alt={update.image.alt} loading="lazy"/>
            </figure>}
          </article>)}
        </div>
      </section>}
      <div className="shell case-cta"><a className="button button-outline" href="/projects">Browse all projects</a>
        <a className="button button-primary" href="/#contact">Discuss your project</a></div>
    </main>
    <Footer studio={studio}/>
  </>;
}
