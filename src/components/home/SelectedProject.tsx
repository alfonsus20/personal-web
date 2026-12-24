import Link from "next/link";
import Cover from "@/components/project/Cover";
import { ExperienceData, ProjectData } from "@/types/data";
import cn from "@/utils/classnames";
import { getProjectHref } from "@/utils/url";

type SelectedProjectProps = {
  experience: ExperienceData;
  project: ProjectData;
  wide?: boolean;
};

const SelectedProject = ({
  experience,
  project,
  wide = false,
}: SelectedProjectProps) => {
  return (
    <Link
      href={getProjectHref(experience.id, project.id)}
      className={cn("group block", wide && "md:col-span-2")}
    >
      <Cover cover={project.cover} size={wide ? "wide" : "half"} />
      <div className="mt-3.5 flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="text-[19px] font-semibold leading-snug group-hover:underline">
          {project.name}
        </h3>
        <span className="text-soft">{experience.company.name}</span>
      </div>
      <p className="text-soft">{project.tagline}</p>
    </Link>
  );
};

export default SelectedProject;
