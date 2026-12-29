// Authentic technology logos (Devicon). Used by the admin icon
// library picker and as the public fallback when a skill has no
// custom uploaded icon.
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

export const techIconLibrary = [
  { name: "React", path: "react/react-original" },
  { name: "JavaScript", path: "javascript/javascript-original" },
  { name: "TypeScript", path: "typescript/typescript-original" },
  { name: "HTML5", path: "html5/html5-original" },
  { name: "CSS3", path: "css3/css3-original" },
  { name: "Python", path: "python/python-original" },
  { name: "FastAPI", path: "fastapi/fastapi-original" },
  { name: "Node.js", path: "nodejs/nodejs-original" },
  { name: "Express", path: "express/express-original" },
  { name: "PostgreSQL", path: "postgresql/postgresql-original" },
  { name: "MySQL", path: "mysql/mysql-original" },
  { name: "MongoDB", path: "mongodb/mongodb-original" },
  { name: "Supabase", path: "supabase/supabase-original" },
  { name: "Firebase", path: "firebase/firebase-original" },
  { name: "Git", path: "git/git-original" },
  { name: "GitHub", path: "github/github-original" },
  { name: "VS Code", path: "vscode/vscode-original" },
  { name: "Bootstrap", path: "bootstrap/bootstrap-original" },
  { name: "Tailwind CSS", path: "tailwindcss/tailwindcss-original" },
  { name: "Next.js", path: "nextjs/nextjs-original" },
  { name: "Vite", path: "vitejs/vitejs-original" },
  { name: "Docker", path: "docker/docker-original" },
  { name: "Figma", path: "figma/figma-original" },
  { name: "C++", path: "cplusplus/cplusplus-original" },
  { name: "Java", path: "java/java-original" },
  { name: "PHP", path: "php/php-original" },
  { name: "Linux", path: "linux/linux-original" },
  { name: "Vercel", path: "vercel/vercel-original" },
];

export function techIconUrl(path) {
  return `${DEVICON}/${path}.svg`;
}

// Best icon for a skill: custom uploaded/selected icon first,
// then a matching library logo by name, otherwise null (initial).
export function resolveSkillIcon(skill) {
  if (skill?.icon_url) return skill.icon_url;
  const name = (skill?.name || "").trim().toLowerCase();
  const aliases = {
    html: "html5",
    css: "css3",
    js: "javascript",
    node: "node.js",
    tailwind: "tailwind css",
    "git & github": "git",
    nextjs: "next.js",
    postgres: "postgresql",
  };
  const target = aliases[name] || name;
  const match = techIconLibrary.find(
    (icon) => icon.name.toLowerCase() === target
  );
  return match ? techIconUrl(match.path) : null;
}
