export const SkillGroups = [
  {
    label: "Languages",
    items: ["Java", "C#", "TypeScript", "Javascript", "Python", "SQL", "C"],
  },
  {
    label: "Backend",
    items: ["Springboot", ".NET Core", "ASP.NET", "NodeJs", "Express", "Django"],
  },
  {
    label: "Frontend",
    items: ["Angular", "React", "Vue", "HTML", "CSS/SCSS", "Framer Motion"],
  },
  {
    label: "APIs & systems",
    items: ["REST", "GraphQL", "Microservices"],
  },
  {
    label: "Databases",
    items: ["SQL Server", "PostgreSQL", "MongoDB", "DynamoDB", "NoSQL"],
  },
  {
    label: "Cloud & delivery",
    items: ["AWS", "Azure", "IBM Cloud", "Docker", "CI/CD", "Maven", "Git", "GitHub"],
  },
  {
    label: "Messaging",
    items: ["Kafka", "RabbitMQ"],
  },
  {
    label: "Security & practice",
    items: ["SAST", "DAST", "Unit Testing", "Secure Coding", "Agile/Scrum"],
  },
];

export const Skills = SkillGroups.flatMap((group) => group.items);
