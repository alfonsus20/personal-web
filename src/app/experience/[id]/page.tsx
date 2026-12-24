import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectFlow from "@/components/project/ProjectFlow";
import experienceList from "@/data/experience";
import { formatPeriod } from "@/utils/period";

type ExperienceDetailProps = {
  params: Promise<{ id: string }>;
};

export const generateStaticParams = () =>
  experienceList.map(({ id }) => ({ id }));

const getExperience = async (params: ExperienceDetailProps["params"]) => {
  const { id } = await params;
  return experienceList.find((experience) => experience.id === id);
};

export const generateMetadata = async ({
  params,
}: ExperienceDetailProps): Promise<Metadata> => {
  const experience = await getExperience(params);
  if (!experience) return {};

  const { company, jobTitle } = experience;

  return {
    title: company.name,
    description: `What Alfonsus Avianto Chandrawan built at ${company.name} as a ${jobTitle}.`,
  };
};

const ExperienceDetail = async ({ params }: ExperienceDetailProps) => {
  const experience = await getExperience(params);

  if (!experience) {
    return notFound();
  }

  const { company, jobTitle, city, startDate, endDate, highlights, projects } =
    experience;

  return (
    <>
      <section className="px-gutter pb-[clamp(48px,6vw,88px)] pt-[clamp(32px,5vw,72px)]">
        <h1 className="text-[clamp(30px,4.1vw,56px)] font-semibold leading-[1.1] tracking-[-0.025em]">
          {company.name}
        </h1>
        <p className="mb-[clamp(32px,4vw,56px)] mt-3.5 text-soft">
          {jobTitle}, {formatPeriod(startDate, endDate)}. {city}, Indonesia.
        </p>
        <ul className="grid max-w-[1080px] gap-x-[clamp(28px,5vw,80px)] gap-y-[18px] md:grid-cols-2">
          {highlights.map((highlight, index) => (
            <li key={index}>{highlight}</li>
          ))}
        </ul>
      </section>
      {projects?.map((project) => (
        <ProjectFlow key={project.id} {...project} />
      ))}
    </>
  );
};

export default ExperienceDetail;
