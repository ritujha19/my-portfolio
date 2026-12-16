import React from "react";
import { IconMail } from "@tabler/icons-react";

const contact = () => {
  return (
    <div className="flex h-full flex-col justify-between gap-6 p-6 sm:p-8">
      <div className="flex w-fit items-center gap-1 self-start rounded-2xl border border-gray-500 px-3 py-1 font-sans">
        <strong className="pb-1 text-2xl text-green-700">&bull;</strong>
        <p className="text-xs">available for job opportunities</p>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
        <h2 className="card-title mb-2 max-w-md text-2xl font-bold sm:text-3xl md:text-4xl">
          Let’s Create Digital
          <hr className="mt-3 text-gray-700" />
          <span className="mt-2 block font-mono text-xl text-gray-500 sm:text-2xl">
            Experiences Together.
          </span>
        </h2>
        <a
          href="mailto:ritu05491@gmail.com"
          className="card-link btn inline-flex w-fit items-center gap-2 rounded-full bg-gray-400 px-4 py-2 text-center font-sans text-white transition duration-300 hover:bg-gray-300 hover:text-black"
        >
          Mail Me
          <IconMail className="h-5 w-5 md:hidden" aria-hidden="true" />
          <lord-icon
            src="https://cdn.lordicon.com/vpbspaec.json"
            trigger="hover"
            state="in-assembly"
            colors="primary:#121331,secondary:#848484"
            class="hidden md:block"
            style={{ width: "40px", height: "40px" }}
          ></lord-icon>
        </a>
      </div>

      <div id="socials" className="flex justify-center">
        <a
          href="https://www.linkedin.com/in/ritu-rani-b18992322"
          className="card-link p-3 sm:p-4"
        >
          <lord-icon
            src="https://cdn.lordicon.com/euybrknk.json"
            trigger="hover"
            state="hover-roll"
            colors="primary:#ffffff,secondary:#30c9e8"
            style={{ width: "50px", height: "50px" }}
          ></lord-icon>
        </a>
        <a href="https://github.com/ritujha19" className="card-link p-3 sm:p-4">
          <lord-icon
            src="https://cdn.lordicon.com/jjxzcivr.json"
            trigger="hover"
            state="hover-roll"
            colors="primary:#ffffff,secondary:#30c9e8"
            style={{ width: "50px", height: "50px" }}
          ></lord-icon>
        </a>
      </div>
    </div>
  );
};

export default contact;
