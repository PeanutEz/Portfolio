import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";

type SectionHeadingProps = {
  id: string;
  /** Chinese numeral for the chapter, e.g. 壹. Decorative. */
  numeral: string;
  kicker: string;
  children: ReactNode;
  aside?: ReactNode;
};

export default function SectionHeading({
  id,
  numeral,
  kicker,
  children,
  aside,
}: SectionHeadingProps) {
  return (
    <Reveal>
      <div className="section-heading">
        <span className="chapter-mark" lang="zh" aria-hidden="true">
          {numeral}
        </span>
        <div>
          <p className="section-kicker">{kicker}</p>
          <h2 id={id}>{children}</h2>
        </div>
        {aside ? <div className="section-intro">{aside}</div> : null}
      </div>
    </Reveal>
  );
}
