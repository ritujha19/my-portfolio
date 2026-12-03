// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import React from "react";
import { AuroraBackground } from "../components/aurora-background";
import { TextGenerateEffect } from "../components/text-generate-effect";
import { MessageForm } from "./cards/MessaageForm";
 
const words = `I’m currently learning full stack development and open to internships, collaborations, and project opportunities. Feel free to reach out anytime.
`;
 
export function TextGenerateEffectDemo() {
  return <TextGenerateEffect words={words}/>;
}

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
        <div className="text-3xl md:text-9xl dark:text-white text-center">
          Contact Me
        </div>
        <div className="font-extralight text-base md:text-4xl font-mono dark:text-neutral-200 py-4 text-center">
          let's connect <br/><span className="text-gray-400 text-xl">and get in touch with me</span>
        </div>
      </motion.div>
    </AuroraBackground>
  );
}

const Contact = () => {
  return (
    <>
      <AuroraBackgroundDemo />
      <section className="bg-neutral-50 px-6 py-16 text-neutral-900 dark:bg-neutral-900 dark:text-white sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div
            className="grid min-w-0 grid-cols-1 gap-6 text-left font-serif text-2xl sm:text-3xl"
            data-aos="fade-right"
            data-aos-delay="100"
          >
            <TextGenerateEffectDemo />
            <img
              src="/contact-image.png"
              alt="Illustration of a developer working at a computer"
              className="mx-auto block h-auto max-h-112 w-full max-w-xs object-contain sm:max-w-sm lg:mx-0"
              data-aos="fade-right"
              data-aos-delay="150"
            />
          </div>
          <div
            className="mx-auto w-full max-w-xl"
            data-aos="fade-left"
            data-aos-delay="100"
          >
            <MessageForm />
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
