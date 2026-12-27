import { Header, Footer, Wordmark } from "../components/brand";
import Contact from "../components/contact";
import DesignStudy from "../components/design-study";
import DrawingSheet from "../components/drawing-sheet";
import Motion from "../components/motion";
import HeroNavigation from "../components/hero-navigation";
import SpatialStudy from "../components/spatial-study";
import { loadPortfolio } from "../lib/project-store";

export const dynamic = "force-dynamic";

const principles = [
  {
    title: "Observe",
    copy: "Every project begins with understanding its surroundings, the brief and the people it is intended for.",
  },
  {
    title: "Explore",
    copy: "We work through drawings, models and iterations, allowing ideas to develop rather than beginning with a predetermined form.",
  },
  {
    title: "Resolve",
    copy: "We bring together spatial intent, material, structure and the practicalities of construction.",
  },
  {
    title: "Realise",
    copy: "We remain involved as drawings translate into built spaces, working closely with the people who make them.",
  },
] as const;

function AmbientLines() {
  return <svg className="ambient-lines ambient-lines-dark" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <g className="ambient-construction">
      <path d="M76 138H1364M76 450H1364M76 762H1364"/>
      <path d="M214 70V830M720 70V830M1226 70V830"/>
    </g>
    <g className="ambient-drawing ambient-drawing-a">
      <path d="M118 676V336H430V676M430 472H652V676M92 676H688"/>
      <path d="M148 336H460M400 472H682M202 676V532H336V676"/>
    </g>
    <g className="ambient-drawing ambient-drawing-b">
      <path d="M818 188H1286V632H818ZM972 188V404H818M972 342H1128V188M1128 188V632M1128 466H1286"/>
      <path d="M818 684H1286M818 670V698M1286 670V698"/>
      <circle cx="1036" cy="530" r="58"/>
    </g>
  </svg>;
}

export default async function Home() {
  const {studio} = await loadPortfolio();

  return <>
    <Header home/>
    <HeroNavigation/>
    <main id="main" className="editorial-home">
      <section className="manifesto-hero" aria-label="GreySlate Architecture and Interiors">
        <SpatialStudy/>
        <div className="hero-brand">
          <Wordmark/>
        </div>
      </section>

      <Motion/>
      <section className="beliefs" aria-labelledby="beliefs-title">
        <div className="shell">
          <h1 id="beliefs-title">How we work</h1>
          <div className="belief-list">
            {principles.map(({title, copy}, index) => <article key={title} data-reveal>
              <DesignStudy study={title}/>
              <div>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h2>{title}</h2>
                <p>{copy}</p>
              </div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="working-drawings" aria-labelledby="drawings-title" data-reveal>
        <div className="shell drawings-heading">
          <p>Working drawings</p>
          <h2 id="drawings-title">On the drawing table</h2>
          <span>We draw a space from above, cut through it and zoom in on the joints. Each view answers a different question for the people building it.</span>
        </div>
        <div className="shell drawing-stack">
          <DrawingSheet drawing="plan" label="Plan study"/>
          <DrawingSheet drawing="section" label="Section study"/>
          <DrawingSheet drawing="joint" label="Construction detail"/>
        </div>
      </section>

      <section id="studio" className="studio-statement" aria-labelledby="studio-title" data-reveal>
        <AmbientLines/>
        <div className="shell">
          <h2 id="studio-title">Introduction to the practice</h2>
          <p className="studio-intro">GreySlate is a young, independent architecture and design practice based in Bengaluru, working across architecture, interiors and master planning.</p>
          <p>Our approach is exploratory and collaborative, with an interest in spatial planning, materiality and the way buildings are put together. We work across scales and typologies, allowing the requirements of each project to inform its design.</p>
        </div>
      </section>

      <section id="contact" className="conversation" data-reveal>
        <div className="shell conversation-inner">
          <p>Start a conversation</p>
          <h2>What would you love to make room for?</h2>
          <div><Contact email={studio.email}/><a className="button button-outline" href="/projects">See our work</a></div>
        </div>
      </section>
    </main>
    <Footer studio={studio}/>
  </>;
}
