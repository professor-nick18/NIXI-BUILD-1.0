import heroImg from "./hero.svg";

const ArrowIcon = () => (
  <svg
    className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Animations (self-contained, no Tailwind config needed) */}
      <style>{`
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(120px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-60px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes riseIn {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .anim-right { animation: slideInRight 0.9s cubic-bezier(.2,.8,.2,1) both; }
        .anim-left  { animation: slideInLeft 0.9s cubic-bezier(.2,.8,.2,1) both; }
        .anim-rise  { animation: riseIn 0.7s ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          .anim-right, .anim-left, .anim-rise { animation: none; }
        }
      `}</style>

      <main
        id="home"
        className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-12 md:grid-cols-2 md:py-20"
      >
        {/* Left: illustration */}
        <div className="anim-left relative order-2 md:order-1">
          <div
            className="absolute -left-6 top-6 h-4/5 w-4/5 rounded-full bg-red-50"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-4 right-4 h-20 w-20 rounded-full bg-red-600"
            aria-hidden="true"
          />
          <img
            src={heroImg}
            alt="Developer working on a laptop surrounded by code and settings icons"
            className="relative w-full max-w-lg"
          />
        </div>

        {/* Right: headline + actions */}
        <div className="order-1 md:order-2">
          <h1 className="font-extrabold leading-[0.95] tracking-tight text-black">
            <span className="anim-right block text-6xl sm:text-7xl lg:text-8xl">
              NIXI
            </span>
            <span
              className="anim-right block text-6xl sm:text-7xl lg:text-8xl"
              style={{ animationDelay: "0.15s" }}
            >
              BUILD
            </span>
          </h1>

          <p
            className="anim-rise mt-6 max-w-md text-lg text-gray-600"
            style={{ animationDelay: "0.7s" }}
          >
            We design and build fast, reliable software for teams that want to
            ship.
          </p>

          <div
            className="anim-rise mt-8 flex flex-wrap gap-4"
            style={{ animationDelay: "0.9s" }}
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-red-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-red-600/25 transition-colors hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600"
            >
              Contact
              <ArrowIcon />
            </a>
            <a
              href="https://github.com/professor-nick18?tab=repositories"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-red-600 px-7 py-3.5 text-base font-semibold text-red-600 transition-colors hover:bg-red-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600"
            >
              Projects
              <ArrowIcon />
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
