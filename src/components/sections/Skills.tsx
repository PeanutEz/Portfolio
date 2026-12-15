import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { skillGroups } from "@/data/portfolio";

export default function Skills() {
  return (
    <section
      className="section shell"
      id="stack"
      aria-labelledby="stack-heading"
    >
      <SectionHeading
        id="stack-heading"
        numeral="贰"
        kicker="The tools I reach for"
        aside={
          <p>
            Nothing exotic. These are the tools I know well enough to be
            productive with, and honest about the limits of.
          </p>
        }
      >
        A practical stack.
      </SectionHeading>
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <Reveal key={group.name} delay={index * 0.1} className="skill-group">
            <h3>{group.name}</h3>
            <p>{group.description}</p>
            <ul className="skill-list">
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
