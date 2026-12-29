// Maps the skill categories stored in Supabase (managed in the
// Admin Dashboard) to professional display groups.
export const skillGroups = [
  { key: "Frontend", label: "Frontend Development" },
  { key: "Backend", label: "Backend & Database" },
  { key: "Programming", label: "Programming Languages" },
  { key: "Tools", label: "Tools & Technologies" },
];

export function groupSkills(skills) {
  return skillGroups
    .map((group) => ({
      ...group,
      skills: skills.filter(
        (skill) => (skill.category || "Frontend") === group.key
      ),
    }))
    .filter((group) => group.skills.length > 0);
}
