import React from "react";
import Contact from "./cards/ContactCards";
import DownloadCv from "./cards/DownloadCv";
import ProjectCard from "./cards/ProjectCard";
import { HoverEffect } from "../components/card-hover-effect";
import { TextHoverEffect } from "../components/text-hover-effect";
import { BackgroundBeams } from "../components/background-beams";
import Skills from "./Skills";
import { Link } from "react-router-dom";

export function TextHoverEffectDemo() {
  return (
    <div className=" flex items-center justify-center">
      <TextHoverEffect />
    </div>
  );
}

const items = [
  {
    content: <Contact darkMode={true} />,
    link: "#contact",
  },
  {
    content: <DownloadCv darkMode={true} />,
    link: "#download-cv",
  },
];

export function CardHoverEffectDemo() {
  return (
    <div
      className="flex w-full flex-col items-center"
      data-aos="fade-up-right"
      data-aos-delay="1000"
    >
      <HoverEffect items={items} />
    </div>
  );
}

export function BackgroundBeamsDemo() {
  return (
    <div className="h-full w-full  bg-neutral-200 dark:bg-neutral-900 relative  antialiased">
      <div
        className="w-full h-full text-center p-4 relative z-20"
        id="Home"
        data-aos="fade-up"
      >
        <p className="mt-20 text-xl sm:text-2xl">Hi, I'm</p>
        <TextHoverEffect text="RITU JHA" className="bold" />
        <p className="px-2 pb-5 text-xl sm:text-2xl md:text-3xl" data-aos="fade-up">
          Exploring Full-Stack Development |
        </p>
        <p className="max-w-4xl px-3 pb-3 text-2xl font-mono text-gray-500 sm:text-3xl md:text-5xl" data-aos="fade-up">
          building web applications and
        </p>
        <p className="px-3 pt-3 text-xl italic font-mono sm:text-2xl md:text-3xl" data-aos="fade-up">
          expanding into full stack development.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/Projects"
            className="rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-500 sm:text-base"
          >
            View my projects
          </Link>
          <Link
            to="/Contact"
            className="rounded-full border border-neutral-500/60 px-6 py-3 text-sm font-semibold transition-colors hover:bg-white/10 sm:text-base"
          >
            Get in touch
          </Link>
        </div>
      </div>
      <BackgroundBeams />
    </div>
  );
}

const Hero = () => {
  return (
    <div className="bg-neutral-200 dark:bg-neutral-900">
      <BackgroundBeamsDemo />
      <CardHoverEffectDemo />
      <h2 className="mt-20 mb-12 px-4 text-center font-serif text-4xl font-bold text-capitalize sm:mt-24 sm:mb-16 sm:text-5xl lg:text-6xl" data-aos="zoom-in">
        Showcase
      </h2>
      <ProjectCard
        className="pb-6"
        title="StayYatra- Travel Booking Website"
        description={
          <>
            StayYatra is a full stack travel booking application that allows
            users to register, login and book hotels.
          </>
        }
        techStack={["Node.js", "Express", "MongoDB", "EJS"]}
        features={[
          "User authentication",
          "Session management",
          "Hotel booking system",
          "Booking history",
          "Responsive design",
          "Database storage",
        ]}
        demoLink="https://stayyatra.onrender.com/"
        githubLink="https://github.com/ritujha19/StayYatra.git"
        images={["/Screenshot 1.png", "/Screenshot 2.png"]}
      />
      <div className="flex justify-center p-4">
        <a
          href="/projects"
          className="px-6 py-3 border border-gray-300 rounded-xl bg-yellow-100 text-black  hover:bg-white hover:text-black transition"
        >
          View More Projects →
        </a>
      </div>
      <Skills />
    </div>
  );
};

export default Hero;
