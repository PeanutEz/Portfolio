"use client";

import { useRef } from "react";
import { XIcon } from "@phosphor-icons/react/dist/csr/X";
import type { Project } from "@/data/portfolio";

export default function ProjectDetails({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button
        ref={trigger}
        className="project-open"
        aria-label={`Read the notes on ${project.title}`}
        onClick={() => dialog.current?.showModal()}
      >
        Read the notes <span aria-hidden="true">→</span>
      </button>
      <dialog
        ref={dialog}
        data-lenis-prevent
        className="project-dialog"
        aria-labelledby={`${project.id}-title`}
        onClose={() => trigger.current?.focus()}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="dialog-content">
          <button
            className="dialog-close"
            aria-label="Close concept details"
            onClick={() => dialog.current?.close()}
          >
            <XIcon size={20} />
          </button>
          <p className="project-category">{project.category}</p>
          <h2 id={`${project.id}-title`}>{project.title}</h2>
          <p>{project.description}</p>
          <p className="project-stack">{project.stack.join(" · ")}</p>
          <h3>The question</h3>
          <p>{project.challenge}</p>
          <h3>How I’d approach it</h3>
          <p>{project.approach}</p>
          <h3>Things to explore</h3>
          <ul>
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          <p className="dialog-note">
            A concept study, shared to show how I think. It isn’t a finished
            project, and it makes no performance claims.
          </p>
        </div>
      </dialog>
    </>
  );
}
