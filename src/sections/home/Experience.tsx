import TimelineItem from "@/components/home/TimelineItem";
import experienceList from "@/data/experience";

const Experience = () => {
  return (
    <section id="experience" className="gutter pt-24 lg:pt-36">
      <h2 className="section-title">Career journey</h2>
      <ol className="max-w-[1040px]">
        {experienceList.map((experience) => (
          <TimelineItem key={experience.id} {...experience} />
        ))}
      </ol>
    </section>
  );
};

export default Experience;
