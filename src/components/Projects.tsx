import xilionPage from "../assets/projects/xilion-page.webp";
import yimiPdv from "../assets/projects/Yimi-pdv.png";
import AstroIcon from "../icons/AstroIcon";
import Firebase from "../icons/Firebase";
import GitHub from "../icons/GitHub";
import Link from "../icons/Link";
import Markdown from "../icons/Markdown";
import NextJS from "../icons/NextJS";
import PostgreSQL from "../icons/PostgreSQL";
import ReactIcon from "../icons/ReactIcon";
import Tailwind from "../icons/Tailwind";
import Wordpress from "../icons/Wordpress";

const TAGS = {
  NextJS: {
    name: "Next.js",
    class: "bg-black text-white",
    icon: NextJS,
  },
  Tailwind: {
    name: "Tailwind CSS",
    class: "bg-[#003159] text-white",
    icon: Tailwind,
  },
  Astro: {
    name: "Astro",
    class: "bg-white/20 text-white",
    icon: AstroIcon,
  },
  Markdown: {
    name: "Markdown",
    class: "bg-black text-white",
    icon: Markdown,
  },
  Wordpress: {
    name: "WordPress",
    class: "bg-white/80 text-black",
    icon: Wordpress,
  },
  React: {
    name: "React",
    class: "bg-[#3b3b3b] text-white",
    icon: ReactIcon,
  },
  Firebase: {
    name: "Firebase",
    class: "bg-yellow-500/50 text-white",
    icon: Firebase,
  },
  PostgreSQL: {
    name: "PostgreSQL",
    class: "bg-[#20425d] text-white",
    icon: PostgreSQL,
  },
};

const PROJECTS = [
  {
    title: "Yimi PDV (coworking) - Punto de venta",
    description:
      "Aplicación web de punto de venta (POS) desarrollada con Next.js, React, PostgreSQL, Firebase y Tailwind. Permite gestionar tu negocio de manera eficiente",
    image: yimiPdv,
    link: "https://web.yimiglobal.com",
    github: "https://github.com/XilionDev/Yimi-web-pos",
    tags: [TAGS.React, TAGS.NextJS, TAGS.Tailwind],
  },
  {
    title: "Xilion - kioscos de autoservicio",
    description:
      "Pagina infomativa de la empresa Xilion, dedicada a la venta de kioscos de autoservicio para restaurantes y comercios. Desarrollada con Astro y manejo de contenido con Markdown.",
    image: xilionPage,
    link: "https://xilion.io",
    github: "https://github.com/XilionDev/xilion-page",
    tags: [TAGS.Astro, TAGS.Markdown, TAGS.Wordpress],
  },
];

const BUTTON =
  "inline-flex bg-gray-100 text-gray-800 border-gray-300 items-center justify-center gap-2 px-3 py-2 space-x-2 text-base transition dark:text-white dark:bg-gray-800 border dark:border-gray-600 focus-visible:ring-yellow-500/80 text-md hover:bg-gray-800 hover:border-gray-900 group max-w-fit rounded-xl hover:text-white focus:outline-none focus-visible:outline-none focus-visible:ring focus-visible:ring-offset-2 active:bg-black";

export default function Projects() {
  return (
    <div className="flex flex-col gap-y-16">
      {PROJECTS.map(({ title, description, image, link, github, tags }) => (
        <article
          key={title}
          className="flex flex-col space-x-0 space-y-8 group md:flex-row md:space-x-8 md:space-y-0"
        >
          <div className="w-full md:w-1/2">
            <div className="relative flex flex-col items-center col-span-6 row-span-5 gap-8 transition duration-500 ease-in-out transform shadow-xl overflow-clip rounded-xl sm:rounded-xl md:group-hover:-translate-y-1 md:group-hover:shadow-2xl lg:border lg:border-gray-800 lg:hover:border-gray-700 lg:hover:bg-gray-800/50">
              <img
                className="object-cover object-top w-full h-56 transition duration-500 sm:h-full md:scale-110 md:group-hover:scale-105"
                src={image}
                alt={`proyecto ${title}`}
              />
            </div>
          </div>
          <div className="flex-1 max-w-[400px]">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 text-pretty">
              {title}
            </h2>
            <div className="flex flex-wrap mt-2">
              <ul className="flex gap-2 flex-row mb-2 flex-wrap">
                {tags.map((tag) => (
                  <li key={tag.name}>
                    <span
                      className={`${tag.class} flex gap-x-2 rounded-full text-xs items-center py-1 px-2`}
                    >
                      <tag.icon className="size-4" />
                      {tag.name}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-gray-700 dark:text-gray-400">
                {description}
              </p>
              <footer className="flex items-end justify-start mt-4 gap-x-4">
                <a
                  href={link}
                  className={BUTTON}
                  target="_blank"
                  rel="noopener"
                >
                  <Link className="size-4" />
                  Preview
                </a>
                <a
                  href={github}
                  className={BUTTON}
                  target="_blank"
                  rel="noopener"
                >
                  <GitHub className="size-4" />
                  Github
                </a>
              </footer>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
