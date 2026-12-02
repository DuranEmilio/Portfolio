import ExperienceItem from "./ExperienceItem";

const EXPERIENCE = [
  {
    date: "Actualmente",
    title: "Desarrollador backend junior en Xilion",
    description:
      "Trabajo en el desarrollo de aplicaciones backend utilizando Node.js, Express y Firebese. Colaboro con un equipo de desarrolladores para crear soluciones escalables y eficientes.",
  },
  {
    date: "Enero 3024",
    title: "Principal Frontend Engineer",
    description:
      "Lidero un equipo de desarrolladores frontend en el proyecto de Yimi-PDV. Trabajo con tecnologías como React, Next.js y TypeScript.",
    link: "https://yimiglobal.com",
  },
  {
    date: "Junio 2022",
    title: "Intern en Xilion",
    description:
      "Participé en un programa de pasantías donde aprendí sobre desarrollo web y trabajé en proyectos reales. Aprendí a trabajar con tecnologías como React, Next.js, Tailwind CSS y TypeScript enfocado en el desarrollo frontend.",
    link: "https://xilion.io",
  },
];

export default function Experience() {
  return (
    <ol className="relative border-s border-gray-200 ml-3">
      {EXPERIENCE.map((item) => (
        <ExperienceItem key={item.title} {...item} />
      ))}
    </ol>
  );
}
