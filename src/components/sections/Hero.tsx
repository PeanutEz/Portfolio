import { ArrowDownIcon } from "@phosphor-icons/react/dist/ssr/ArrowDown";
import Reveal from "@/components/Reveal";
import ApiTerminal from "@/components/ApiTerminal";
import { InkMountains, Seal } from "@/components/Ornaments";
import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section id="home" className="hero-section" aria-labelledby="hero-heading">
      <InkMountains className="hero-mountains" />
      <div className="hero shell">
        <Reveal className="hero-copy">
          <p className="eyebrow">Hi there, I’m</p>
          <div className="hero-name">
            <h1 id="hero-heading">
              {profile.name}
              <span className="visually-hidden">
                {" "}
                (<span lang="zh">{profile.chineseName}</span>), {profile.role}
              </span>
            </h1>
            <span className="hero-vertical" lang="zh" aria-hidden="true">
              {profile.chineseName}
            </span>
            <Seal className="hero-seal" />
          </div>
          <p className="hero-lede">
            I build the parts of software you never see: the API behind the
            button, the query behind the page.
          </p>
          <p className="hero-description">
            I’m a backend developer working mostly in TypeScript, Node.js, and
            C#. I care about clear endpoints, well-behaved databases, and
            systems that keep quietly working.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">
              See what I’m exploring
            </a>
            <a className="button secondary" href="#contact">
              Say hello
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.16}>
          <ApiTerminal />
        </Reveal>
      </div>
      <div className="hero-bottom shell">
        <a className="scroll-cue" href="#about">
          <ArrowDownIcon size={15} />
          Keep scrolling
        </a>
      </div>
    </section>
  );
}
