// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import React from "react";
import { AuroraBackground } from "../components/aurora-background";

export function AuroraBackgroundDemo() {
  return (
    <AuroraBackground>
      <motion.div
        initial={{ opacity: 0.0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="relative flex flex-col gap-4 items-center justify-center px-4"
      >
        <div className="text-center text-5xl dark:text-white sm:text-6xl md:text-8xl lg:text-9xl">
          About Me
        </div>
        <div className="py-4 text-center font-mono text-base font-extralight dark:text-neutral-200 sm:text-xl md:text-2xl lg:text-3xl">
          let's get to know about me a little more
        </div>
      </motion.div>
    </AuroraBackground>
  );
}

const About = () => {
  return (
    <>
      <AuroraBackgroundDemo />
      <section
        id="About"
        className="bg-neutral-50 px-6 py-16 text-neutral-900 dark:bg-neutral-900 dark:text-white sm:px-8 sm:py-20"
      >
        <div
          className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16"
          data-aos="fade-up"
        >
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-sky-700 dark:text-sky-300">
              A little about me
            </p>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Hey, nice to meet you.
              <span className="mt-2 block font-serif italic gradient-text-animated">
                I’m Ritu Jha.
              </span>
            </h1>
            <div className="mt-7 max-w-2xl space-y-5 text-base leading-7 text-neutral-700 dark:text-neutral-300 sm:text-lg sm:leading-8">
              <p>
              My name is Ritu Jha, and I am a BA English Honours student who
              chose to step into the world of web development out of pure
              curiosity and passion. Coming from a humanities background, my
              journey into tech has been unconventional — full of challenges,
              restarts, and small wins that kept me going.
              </p>
              <p>
              I have built knowledge in HTML, CSS, JavaScript, Bootstrap, and
              Tailwind CSS for front-end development, along with Node.js,
              Express, EJS, and MongoDB on the back-end. I am currently learning
              React and also exploring 3D design with Blender to discover where
              my creative and technical interests meet.
              </p>
              <p>
              I won't claim to be perfect — I am still learning, still figuring
              things out, and growing one step at a time. What I do bring is an
              open mind, a willingness to keep trying, and a genuine interest in
              building things that work and look good.
              </p>
            </div>
          </div>

          <figure className="relative isolate mx-auto w-full max-w-lg">
            <div
              aria-hidden="true"
              className="absolute -inset-3 -z-10 rounded-4xl bg-linear-to-br from-sky-500/20 via-indigo-500/10 to-fuchsia-500/20 blur-2xl"
            />
            <img
              src="/About-image.png"
              alt="Illustration of a developer working at a computer"
              className="aspect-4/3 w-full rounded-3xl border border-neutral-200 bg-neutral-100 object-cover shadow-2xl shadow-neutral-900/10 dark:border-white/10 dark:bg-neutral-800 dark:shadow-black/30"
            />
            <figcaption className="mt-4 text-center text-sm text-neutral-600 dark:text-neutral-400">
              Curiosity brought me to tech; creativity keeps me building.
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  );
};

export default About;
