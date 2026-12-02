import Badge from "./components/Badge";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Projects from "./components/Projects";
import SectionContainer from "./components/SectionContainer";
import SocialPill from "./components/SocialPill";
import Code from "./icons/Code";
import GitHub from "./icons/GitHub";
import LinkedIn from "./icons/LinkedIn";
import Mail from "./icons/Mail";
import SuitCase from "./icons/SuitCase";

export default function App() {
  return (
    <>
      <div className="absolute top-0 z-[-2] h-screen w-screen bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />
      <Header />
      <main className="px-4">
        <SectionContainer className="py-44 pb-22">
          <img
            className="rounded-full w-12 h-12 mb-4"
            src="https://static.vecteezy.com/system/resources/thumbnails/009/292/244/small_2x/default-avatar-icon-of-social-media-user-vector.jpg"
            alt="logo"
          />
          <h1 className="text-white text-3xl md:text-4xl xl:text-5xl font-bold flex flex-row gap-x-4 lg:pb-10 pb-6">
            Hey, soy Emilio{" "}
            <a
              href="/"
              target="_blank"
              rel="noopener"
              className="flex justify-center items-center"
            >
              <Badge>Disponible para trabajar</Badge>
            </a>
          </h1>
          <h2 className="lg:text-2xl text-xl opacity-80 text-wrap max-w-[700px]">
            <span>+4 años de experiencia. </span>
            <span className="text-yellow-200">
              Desarrollador web, programador Frontend y Backend
            </span>
            . <span className="text-red-200/90"> De Colima, Mexico</span>.{" "}
            <span className="opacity-80">
              Especializado en crear soluciones practicas y optimas para
              aplicaciones únicas
            </span>
          </h2>
          <nav className="flex gap-4 mt-8 flex-wrap">
            <SocialPill href="/">
              <LinkedIn className="size-4 md:size-6" />
              LinkedIn
            </SocialPill>
            <SocialPill href="/">
              <GitHub className="size-4 md:size-6" />
              GitHub
            </SocialPill>
            <SocialPill href="mailto:durantelleze@gmail.com">
              <Mail className="size-4 md:size-6" />
              durantelleze@gmail.com
            </SocialPill>
          </nav>
        </SectionContainer>

        <SectionContainer id="experience">
          <h2 className="text-3xl font-semibold mb-6 flex items-center gap-x-2">
            <SuitCase className="size-6" />
            Expeiencia laboral
          </h2>
          <Experience />
        </SectionContainer>

        <SectionContainer id="projects">
          <h2 className="text-3xl font-semibold mb-6 flex items-center gap-x-2">
            <Code className="size-6" />
            Proyectos
          </h2>
          <Projects />
        </SectionContainer>
      </main>
      <Footer />
    </>
  );
}
