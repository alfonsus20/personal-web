import Image from "next/image";
import Link from "next/link";
import Cover from "@/components/project/Cover";
import { ExperienceData } from "@/types/data";
import { formatPeriod } from "@/utils/period";
import { getProjectHref } from "@/utils/url";

const TimelineItem = ({
  id,
  jobTitle,
  company,
  city,
  startDate,
  endDate,
  highlights,
  projects = [],
}: ExperienceData) => {
  return (
    <li className="group/item relative pb-14 pl-16 last:pb-0 max-[340px]:pl-[52px] md:pl-[clamp(88px,8vw,104px)]">
      <span
        aria-hidden
        className="absolute bottom-2.5 left-[23px] top-[58px] w-0.5 rounded-sm bg-line group-last/item:hidden max-[340px]:left-[19px] md:left-[31px] md:top-[74px]"
      />
      <Image
        src={company.mark}
        alt=""
        sizes="64px"
        className="absolute left-0 top-0 h-12 w-12 rounded-md ring-1 ring-line max-[340px]:h-10 max-[340px]:w-10 md:h-16 md:w-16"
      />

      <div className="flex flex-wrap items-baseline justify-between gap-x-6 pt-1.5">
        <h3 className="text-[19px] font-semibold leading-snug">{jobTitle}</h3>
        <span className="text-soft">{formatPeriod(startDate, endDate)}</span>
      </div>
      <p className="mb-3.5 text-soft">
        <span className="font-medium text-ink">{company.name}</span>, {city}
      </p>

      <ul className="max-w-[46em] space-y-2">
        {highlights.map((highlight, index) => (
          <li key={index}>{highlight}</li>
        ))}
      </ul>

      {projects.length > 0 && (
        <ul className="mt-6 grid grid-cols-2 gap-x-3.5 gap-y-4 md:grid-cols-3 lg:grid-cols-5">
          {projects.map((project) => (
            <li key={project.id}>
              <Link
                href={getProjectHref(id, project.id)}
                className="block text-sm font-medium leading-snug hover:underline"
              >
                <Cover cover={project.cover} size="thumb" className="mb-2" />
                {project.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};

export default TimelineItem;
