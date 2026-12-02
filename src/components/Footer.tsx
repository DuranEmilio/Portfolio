export default function Footer() {
  return (
    <footer className="opacity-80 m-4 min-[375px]:pl-4 md:pl-0 mt-16 w-full mx-auto container lg:max-w-4xl md:max-w-2xl mb-10 flex justify-center">
      <div className="w-full mx-auto max-w-screen-xl p-4 md:flex md:items-center md:justify-between">
        <span className="text-sm sm:text-center">
          © 2025{" "}
          <a href="https://flowbite.com/" className="hover:underline">
            Emilio Duran
          </a>
        </span>
        <ul className="flex flex-wrap items-center mt-3 text-sm font-medium text-white/90 sm:mt-0">
          <li>
            <a href="#about" className="hover:underline me-4 md:me-6">
              Sobre mí
            </a>
          </li>
          <li>
            <a href="mailto:durantelleze@gmail.com" className="hover:underline">
              Contacto
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
