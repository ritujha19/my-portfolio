"use client";
import React from "react";
import { InfiniteMovingCards } from "../components/infinite-moving-cards";

export function InfiniteMovingCardsDemo() {
  
const Skills1 = [
  {
    title: "HTML5",
    iconName: "IconHtml5",
  },
  {
    title: "CSS3",
    iconName: "IconCss3",
  },
  {
    title: "JavaScript",
    iconName: "IconJavascript",
  },
  {
    title: "TypeScript",
    iconName: "IconTypescript"
  },
  {
    title: "React.js",
    iconName: "IconReact",
  },
  {
    title: "Next.js",
    iconName: "IconNextjs",
  },
  {
    title: "Tailwind CSS",
    iconName: "IconTailwind",
  },
  {
    title: "Bootstrap",
    iconName: "IconBootstrap",
  },
  {
    title: "React Native",
    iconName: "IconReact",
  },
  {
    title: "Expo",
    iconName: "IconExpo",
  },
  {
    title: "Responsive Design",
    iconName: "IconDesktop",
  },
  {
    title: "shadcn/ui",
    iconName: "IconCode",
  },
  {
    title: "Aceternity UI",
    iconName: "IconCode",
  },
];

  
const Skills2 = [
  {
    title: "Node.js",
    iconName: "IconNodejs",
  },
  {
    title: "Express.js",
    iconName: "IconServer",
  },
  {
    title: "EJS",
    iconName: "IconCode",
  },
  {
    title: "MongoDB",
    iconName: "IconMongodb",
  },
  {
    title: "REST APIs",
    iconName: "IconServer",
  },
  {
    title: "Firebase",
    iconName: "IconFirebase",
  },
  {
    title: "Firestore",
    iconName: "IconFirebase",
  },
  {
    title: "User Authentication",
    iconName: "IconLock",
  },
  {
    title: "Session Management",
    iconName: "IconSession",
  },
  {
    title: "Git",
    iconName: "IconGit",
  },
  {
    title: "GitHub",
    iconName: "IconGithub",
  },
  {
    title: "Vercel",
    iconName: "IconVercel",
  },
  {
    title: "Render",
    iconName: "IconCloud",
  },
];


  return (
    <>
      <h2 className="mt-20 mb-8 px-4 text-center font-mono text-3xl font-bold sm:mt-24 sm:mb-10 sm:text-4xl lg:text-6xl" data-aos="zoom-in">Skills & Technologies</h2>
      <p className="text-lg text-center text-gray-600 dark:text-gray-400 font-sans" data-aos="zoom-in" data-aos-delay="200">
        Tools and technologies I work with.
      </p>
      <div className="flex min-h-64 w-full flex-col items-center justify-center overflow-hidden rounded-md bg-neutral-200 antialiased dark:bg-neutral-900 dark:bg-grid-white/[0.05]">
        <InfiniteMovingCards items={[...Skills1, ...Skills1]} direction="left" speed="slow" />
        <InfiniteMovingCards items={[...Skills2, ...Skills2]} direction="right" speed="slow" />
      </div>
    </>
  );
}


export default InfiniteMovingCardsDemo;
