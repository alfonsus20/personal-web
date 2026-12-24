import SelectedProject from "@/components/home/SelectedProject";
import selectedWork from "@/data/selected-work";

const SelectedWork = () => {
  return (
    <section id="work" className="px-gutter">
      <h2 className="section-title">Selected work</h2>
      <div className="grid gap-x-[clamp(16px,1.8vw,28px)] gap-y-[clamp(32px,3.6vw,56px)] md:grid-cols-2">
        {selectedWork.map(({ experience, project }, index) => (
          <SelectedProject
            key={project.id}
            experience={experience}
            project={project}
            wide={index === 0}
          />
        ))}
      </div>
    </section>
  );
};

export default SelectedWork;
