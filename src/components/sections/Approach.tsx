import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { approach } from "@/data/portfolio";

const numerals = ["一", "二", "三", "四", "五"];

export default function Approach() {
  return (
    <section
      className="section shell"
      id="approach"
      aria-labelledby="approach-heading"
    >
      <SectionHeading
        id="approach-heading"
        numeral="肆"
        kicker="How I like to work"
      >
        Good systems start with good questions.
      </SectionHeading>
      <ol className="approach-list">
        {approach.map((item, index) => (
          <li key={item.title} className="approach-row">
            <Reveal delay={index * 0.08} className="approach-inner">
              <span className="approach-number" lang="zh" aria-hidden="true">
                {numerals[index]}
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
