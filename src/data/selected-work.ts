import experienceList from "@/data/experience";

/** Projects shown on the homepage, in order. The first one runs full width. */
const SELECTED = [
  ["traveloka", "flight-name-correction"],
  ["traveloka", "bus-reschedule"],
  ["traveloka", "preflight-report"],
  ["mceasy", "live-view"],
  ["garena", "lucky-spin"],
] as const;

const selectedWork = SELECTED.map(([experienceId, projectId]) => {
  const experience = experienceList.find((exp) => exp.id === experienceId);
  const project = experience?.projects?.find((item) => item.id === projectId);

  if (!experience || !project) {
    throw new Error(`Unknown selected work: ${experienceId}/${projectId}`);
  }

  return { experience, project };
});

export default selectedWork;
