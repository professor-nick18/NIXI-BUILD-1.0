/* ------------------------------------------------------------------
   EDIT YOUR DETAILS HERE
   ------------------------------------------------------------------ */
const PHONE = "8168541626"; // with country code, e.g. +91XXXXXXXXXX
const WHATSAPP_NUMBER = "8168541626"; // country code + number, digits only (no + or spaces)
const WHATSAPP_MESSAGE = "Hi, I found you through your portfolio."; // optional first message
const INSTAGRAM_USERNAME = "niikhilll_1"; // without @
const GITHUB_URL = "https://github.com/professor-nick18/portfolio";
/* ------------------------------------------------------------------ */

const Icon = ({ children }) => (
  <svg
    className="h-9 w-9"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const PhoneIcon = () => (
  <Icon>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </Icon>
);

const WhatsAppIcon = () => (
  <Icon>
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </Icon>
);

const InstagramIcon = () => (
  <Icon>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <path d="M17.5 6.5h.01" />
  </Icon>
);

const GitHubIcon = () => (
  <Icon>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </Icon>
);

const ArrowIcon = () => (
  <svg
    className="h-6 w-6 shrink-0 text-gray-400 transition-all duration-200 group-hover:translate-x-1 group-hover:text-red-600"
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

const contacts = [
  {
    label: "Phone",
    value: PHONE,
    href: `tel:${PHONE}`, // opens the dialpad
    icon: <PhoneIcon />,
    external: false,
  },
  {
    label: "WhatsApp",
    value: "Chat on WhatsApp",
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      WHATSAPP_MESSAGE
    )}`, // opens a WhatsApp chat
    icon: <WhatsAppIcon />,
    external: true,
  },
  {
    label: "Instagram",
    value: `@${INSTAGRAM_USERNAME}`,
    href: `https://instagram.com/${INSTAGRAM_USERNAME}`,
    icon: <InstagramIcon />,
    external: true,
  },
  {
    label: "GitHub",
    value: "professor-nick18",
    href: GITHUB_URL,
    icon: <GitHubIcon />,
    external: true,
  },
];

export default function ContactPage() {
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
        id="contact"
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

        <header className="relative max-w-2xl">
          <h1 className="font-extrabold leading-[0.95] tracking-tight text-black">
            <span className="anim-right block text-5xl sm:text-6xl lg:text-7xl">
              GET IN
            </span>
            <span
              className="anim-right block text-5xl sm:text-6xl lg:text-7xl"
              style={{ animationDelay: "0.15s" }}
            >
              TOUCH
            </span>
          </h1>
          <p
            className="anim-rise mt-6 max-w-md text-lg text-gray-600"
            style={{ animationDelay: "0.6s" }}
          >
            Have a project, an idea or an opportunity? Pick the way that suits
            you best.
          </p>
        </header>

        <ul className="relative mt-14 grid gap-6 sm:grid-cols-2">
          {contacts.map((item, i) => (
            <li
              key={item.label}
              className="anim-rise"
              style={{ animationDelay: `${0.8 + i * 0.12}s` }}
            >
              <a
                href={item.href}
                {...(item.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group flex items-center gap-5 rounded-3xl border-2 border-gray-200 bg-white p-6 transition-colors duration-200 hover:border-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600"
              >
                <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-black text-white transition-colors duration-200 group-hover:bg-red-600">
                  {item.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-2xl font-extrabold tracking-tight text-black">
                    {item.label}
                  </span>
                  <span className="mt-1 block truncate text-base text-gray-600">
                    {item.value}
                  </span>
                </span>
                <ArrowIcon />
              </a>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
