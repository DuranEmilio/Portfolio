import { useEffect, useState } from "react";

const navItems = [
  { title: "Experiencia", label: "experience", url: "/#experience" },
  { title: "Proyectos", label: "projects", url: "/#projects" },
  { title: "Sobre mí", label: "about", url: "/#about" },
  { title: "Contacto", label: "contact", url: "mailto:durantelleze@gmail.com" },
];

export default function Header() {
  const [active, setActive] = useState("");

  // Highlight the nav link of the section currently on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { threshold: 0.3 },
    );
    for (const section of document.querySelectorAll("section")) {
      observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 z-10 flex items-center justify-center w-full mx-auto mt-2">
      <nav className="flex px-3 text-sm font-medium rounded-full text-gray-600 dark:text-gray-200 justify-center items-center">
        {navItems.map((link) => (
          <a
            key={link.label}
            className={`relative block px-2 py-2 transition hover:text-blue-500 dark:hover:text-blue-500 ${active === link.label ? "text-blue-500" : ""}`}
            href={link.url}
          >
            {link.title}
          </a>
        ))}
      </nav>
    </header>
  );
}
