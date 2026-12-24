import { Fragment } from "react";
import skillSet from "@/data/skills";

const Skills = () => {
  return (
    <section className="px-gutter pt-20 lg:pt-32">
      <h2 className="section-title">Tools</h2>
      <dl className="grid gap-x-12 md:grid-cols-[clamp(220px,25vw,340px)_minmax(0,1fr)] md:gap-y-3">
        {skillSet.map(({ title, skills }) => (
          <Fragment key={title}>
            <dt className="font-medium">{title}</dt>
            <dd className="max-md:mb-4">{skills.join(", ")}</dd>
          </Fragment>
        ))}
      </dl>
    </section>
  );
};

export default Skills;
