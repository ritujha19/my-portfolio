import {
  IconArrowUp,
  IconArrowUpRight,
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { TextGenerateEffect } from "../components/text-generate-effect";

const Footor = () => {
  const navLinks = [
    { label: "Home", to: "/" },
    { label: "About", to: "/About" },
    { label: "Projects", to: "/Projects" },
    { label: "Contact", to: "/Contact" },
  ];

  return (
    <footer className="relative border-t border-neutral-200 bg-neutral-50 text-neutral-900 dark:border-white/10 dark:bg-neutral-900 dark:text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-14 sm:px-8 md:grid-cols-12 md:gap-8 md:py-16">
        <div className="md:col-span-6">
          <div className="flex items-center gap-3">
            <img
              src="/RJ.png"
              alt=""
              className="h-11 w-11 rounded-full object-cover ring-1 ring-neutral-300 dark:ring-white/20"
            />
            <div>
              <p className="font-mono text-lg font-semibold">Ritu Jha</p>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                Full-stack developer in progress
              </p>
            </div>
          </div>

          <div className="mt-5 max-w-lg">
            <TextGenerateEffect
              words="Building thoughtful experiences for the web."
              className="text-left"
              duration={0.8}
            />
          </div>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-neutral-300 px-3 py-1.5 text-xs text-neutral-600 dark:border-white/15 dark:text-neutral-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Open to opportunities and collaborations
          </div>
        </div>

        <nav aria-label="Footer navigation" className="md:col-span-3">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400">
            Explore
          </h2>
          <div className="space-y-3">
            {navLinks.map(({ label, to }) => (
              <div key={label}>
                <Link
                  to={to}
                  className="text-sm text-neutral-700 transition-colors hover:text-sky-600 dark:text-neutral-300 dark:hover:text-sky-300"
                >
                  {label}
                </Link>
              </div>
            ))}
          </div>
        </nav>

        <div className="md:col-span-3">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400">
            Say hello
          </h2>
          <a
            href="mailto:ritu05491@gmail.com"
            className="group inline-flex items-center gap-2 text-sm text-neutral-700 transition-colors hover:text-sky-600 dark:text-neutral-300 dark:hover:text-sky-300"
          >
            <IconMail size={18} stroke={1.7} aria-hidden="true" />
            ritu05491@gmail.com
            <IconArrowUpRight
              size={16}
              stroke={1.7}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>

          <div className="mt-5 flex items-center gap-3">
            <a
              href="https://github.com/ritujha19"
              target="_blank"
              rel="noreferrer"
              aria-label="Ritu Jha on GitHub (opens in a new tab)"
              className="rounded-full border border-neutral-300 p-2.5 text-neutral-600 transition hover:border-sky-500 hover:text-sky-600 dark:border-white/15 dark:text-neutral-300 dark:hover:text-sky-300"
            >
              <IconBrandGithub size={19} stroke={1.7} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/ritu-rani-b18992322"
              target="_blank"
              rel="noreferrer"
              aria-label="Ritu Jha on LinkedIn (opens in a new tab)"
              className="rounded-full border border-neutral-300 p-2.5 text-neutral-600 transition hover:border-sky-500 hover:text-sky-600 dark:border-white/15 dark:text-neutral-300 dark:hover:text-sky-300"
            >
              <IconBrandLinkedin size={19} stroke={1.7} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-200 dark:border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col-reverse items-center justify-between gap-4 px-6 py-5 text-xs text-neutral-500 dark:text-neutral-400 sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} Ritu Jha. Made with curiosity.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 transition-colors hover:text-sky-600 dark:hover:text-sky-300"
          >
            Back to top
            <IconArrowUp size={16} stroke={1.7} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footor;
