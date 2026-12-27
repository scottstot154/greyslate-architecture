import { Menu } from "lucide-react";
import type { Studio } from "../lib/portfolio";

export function Wordmark() {
  return <>
    <span className="wordmark">
      <img src="/images/greyslate-logo-generated.png?v=generated-1" alt="GreySlate" width={2170} height={725}/>
    </span>
    <small>Architecture + Interiors</small>
  </>;
}

export function Brand() {
  return <a className="brand" href="/" aria-label="GreySlate home">
    <Wordmark/>
  </a>;
}

const links = <><a href="/projects">Portfolio</a><a href="/#studio">About us</a><a href="/#contact">Contact us</a></>;

export function Header({home = false}: {home?: boolean}) {
  return <header className={home ? "site-header home-header" : "site-header"}>
    <a href="#main" className="skip-link">Skip to content</a>
    <div className="shell header-inner">
      <Brand />
      <nav className="desktop-nav" aria-label="Main navigation">{links}</nav>
      <details className="mobile-nav">
        <summary aria-label="Main navigation"><Menu size={24}/></summary>
        <nav aria-label="Main navigation">{links}</nav>
      </details>
    </div>
  </header>;
}

export function Footer({studio}: {studio: Studio}) {
  return <footer className="site-footer">
    <div className="shell footer-inner">
      <Brand />
      <span>{studio.location || "Architecture · Interiors · Master planning"}</span>
      <div className="footer-meta">
        <a className="plain-link" href="/studio-editor">Studio sign-in</a>
        <span className="developer-credit">Developed with &lt;3 by Amogh</span>
      </div>
    </div>
  </footer>;
}
