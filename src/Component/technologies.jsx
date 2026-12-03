const technologies = [
  {
    name: "MongoDB",
    letter: "M",
    text: "A flexible database that stores your app's data as documents and scales as you grow.",
  },
  {
    name: "Express",
    letter: "E",
    text: "A lightweight framework on top of Node.js for building fast, clean APIs.",
  },
  {
    name: "React",
    letter: "R",
    text: "A library for building quick, interactive interfaces from reusable components.",
  },
  {
    name: "Node.js",
    letter: "N",
    text: "The JavaScript runtime that runs our server code, so one language covers the whole stack.",
  },
];

export default function TechnologiesPage() {
  return (
    <div className="min-h-screen bg-white">
      <style>{`
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(120px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes riseIn {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .anim-right { animation: slideInRight 0.9s cubic-bezier(.2,.8,.2,1) both; }
        .anim-rise  { animation: riseIn 0.7s ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          .anim-right, .anim-rise { animation: none; }
        }
      `}</style>

      <main
        id="technologies"
        className="relative mx-auto max-w-6xl overflow-hidden px-6 py-12 md:py-20"
      >
        <div
          className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-red-50"
          aria-hidden="true"
        />
        <div
          className="absolute -right-6 top-6 h-16 w-16 rounded-full bg-red-600"
          aria-hidden="true"
        />

        <header className="relative max-w-2xl">
          <h1 className="font-extrabold leading-[0.95] tracking-tight text-black">
            <span className="anim-right block text-5xl sm:text-6xl lg:text-7xl">
              TECHNOLOGIES
            </span>
            <span
              className="anim-right block text-5xl sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "0.15s" }}
            >
              WE USE
            </span>
          </h1>
          <p
            className="anim-rise mt-6 max-w-md text-lg text-gray-600"
            style={{ animationDelay: "0.6s" }}
          >
            We build with the MERN stack: four tools that work together from
            database to browser.
          </p>
        </header>

        <ul className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {technologies.map((tech, i) => (
            <li
              key={tech.name}
              className="anim-rise group rounded-3xl border-2 border-gray-200 bg-white p-6 transition-colors duration-200 hover:border-red-600"
              style={{ animationDelay: `${0.8 + i * 0.12}s` }}
            >
              <div
                className="flex h-20 w-20 items-center justify-center rounded-full bg-black text-4xl font-extrabold text-white transition-colors duration-200 group-hover:bg-red-600"
                aria-hidden="true"
              >
                {tech.letter}
              </div>
              <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-black">
                {tech.name}
              </h2>
              <p className="mt-2 text-base leading-relaxed text-gray-600">
                {tech.text}
              </p>
            </li>
          ))}
        </ul>

      </main>
    </div>
  );
}