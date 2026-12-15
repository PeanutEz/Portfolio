import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/data/portfolio";
import ProjectArt from "@/components/ProjectArt";
import ProjectDetails from "@/components/ProjectDetails";

export default function Projects() {
  return (
    <section
      className="section shell"
      id="projects"
      aria-labelledby="projects-heading"
    >
      <SectionHeading
        id="projects-heading"
        numeral="叁"
        kicker="Things I’m thinking through"
        aside={
          <p>
            To be upfront: these are concept studies, not finished client work.
            They show the kind of problems I like to chew on.
          </p>
        }
      >
        Under the surface.
      </SectionHeading>
      <div className="project-grid">
        {projects.map((project, index) => (
          <Reveal
            key={project.id}
            className="project-card"
            delay={index * 0.08}
          >
            <ProjectArt index={index} />
            <div className="project-meta">
              <p className="project-category">{project.category}</p>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <p className="project-stack">{project.stack.join(" · ")}</p>
              <ProjectDetails project={project} />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
