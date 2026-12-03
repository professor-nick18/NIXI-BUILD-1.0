const services = [
  "Develop responsive and modern websites.",
  "Build full-stack web applications.",
  "Create RESTful APIs and backend functionality.",
  "Design and integrate database-driven solutions.",
  "Develop practical software solutions for businesses.",
];

export default function AboutPage() {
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
        id="about"
        className="relative mx-auto max-w-6xl overflow-hidden px-6 py-12 md:py-20"
      >
        {/* Soft red accents, same as the other pages */}
        <div
          className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-red-50"
          aria-hidden="true"
        />
        <div
          className="absolute -right-6 top-6 h-16 w-16 rounded-full bg-red-600"
          aria-hidden="true"
        />

        {/* Heading */}
        <header className="relative">
          <h1 className="font-extrabold leading-[0.95] tracking-tight text-black">
            <span className="anim-right block text-5xl sm:text-6xl lg:text-7xl">
              ABOUT
            </span>
            <span
              className="anim-right block text-5xl sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "0.15s" }}
            >
              ME
            </span>
          </h1>
        </header>

        {/* What we do + Education / Achievements */}
        <div className="relative mt-14 grid gap-8 lg:grid-cols-5">
          <section
            className="anim-rise rounded-3xl border-2 border-gray-200 bg-white p-8 lg:col-span-3"
            style={{ animationDelay: "0.6s" }}
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-black">
              What We Do
            </h2>
            <ul className="mt-6 space-y-4">
              {services.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    className="mt-2 h-3 w-3 shrink-0 rounded-full bg-red-600"
                    aria-hidden="true"
                  />
                  <span className="text-lg text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="flex flex-col gap-8 lg:col-span-2">
            <section
              className="anim-rise group rounded-3xl border-2 border-gray-200 bg-white p-8 transition-colors duration-200 hover:border-red-600"
              style={{ animationDelay: "0.75s" }}
            >
              <h2 className="text-2xl font-extrabold tracking-tight text-black">
                Education
              </h2>
              <p className="mt-3 text-lg text-gray-700">
                B.Tech from Kurukshetra University
              </p>
            </section>

            <section
              className="anim-rise group rounded-3xl border-2 border-gray-200 bg-white p-8 transition-colors duration-200 hover:border-red-600"
              style={{ animationDelay: "0.9s" }}
            >
              <h2 className="text-2xl font-extrabold tracking-tight text-black">
                Achievements
              </h2>
              <p className="mt-3 text-lg text-gray-700">
                Won the 12/16 Hackathon with 1st position.
              </p>
            </section>
          </div>
        </div>

        {/* Goal */}
        <section
          className="anim-rise group relative mt-8 rounded-3xl border-2 border-gray-200 bg-white p-8 transition-colors duration-200 hover:border-red-600"
          style={{ animationDelay: "1.05s" }}
        >
          <h2 className="text-2xl font-extrabold tracking-tight text-black">
            My Goal
          </h2>
          <p className="mt-3 max-w-3xl text-lg text-gray-700">
            My goal is to grow into a skilled Software Engineer who builds
            meaningful technology, contributes to innovative teams, and creates
            products that make a real difference.
          </p>
          <p className="mt-4 max-w-3xl text-lg text-gray-700">
            I'm always open to interesting projects, collaborations,
            internships, and opportunities to work with ambitious people.
          </p>
        </section>
      </main>
    </div>
  );
}
