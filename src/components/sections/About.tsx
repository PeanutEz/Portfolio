import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { capabilities } from "@/data/portfolio";

export default function About() {
  return (
    <section
      className="section shell"
      id="about"
      aria-labelledby="about-heading"
    >
      <SectionHeading id="about-heading" numeral="壹" kicker="A bit about me">
        Hello, I’m Luke.
      </SectionHeading>
      <div className="about-grid">
        <Reveal className="about-scroll">
          <p className="couplet" lang="zh">
            慢工出细活
          </p>
          <p className="couplet-translation">
            “Slow work makes fine work.” An old saying I keep coming back to.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="about-copy">
          <p className="about-lead">
            I like the work that happens behind the screen. An API that makes
            sense on the first read. A query that stops being slow. A system
            that just keeps working, so nobody has to think about it.
          </p>
          <p>
            Most of what I write is backend code in Node.js, TypeScript, and C#.
            I spend a lot of time with relational databases, reach for Redis
            when it genuinely helps, and pay attention to the unglamorous steps
            between writing code and running it.
          </p>
          <p>
            My name in Chinese is <span lang="zh">嘉乐</span>. That’s the little
            red seal you’ll see around this page.
          </p>
        </Reveal>
      </div>
      <div className="capabilities-grid">
        {capabilities.map((capability, index) => (
          <Reveal key={capability.number} delay={index * 0.06}>
            <article className="capability">
              <span className="capability-glyph" lang="zh" aria-hidden="true">
                {capability.glyph}
              </span>
              <p className="capability-meaning">
                <span lang="zh">{capability.glyph}</span>,{" "}
                {capability.glyphMeaning}
              </p>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
