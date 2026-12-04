import React from "react";
import Ritu_Jha_CV from "../../assets/Ritu_Jha_CV.pdf";

const DownloadCv = ({ darkMode = true }) => {
  return (
    <>
      <div className="p-5">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h4 className="card-title mb-2 font-mono text-2xl font-bold sm:text-3xl">
              Download My CV
            </h4>
            <div>
              <lord-icon
                src="https://cdn.lordicon.com/ddumgjyf.json"
                trigger="loop"
                delay="1500"
                colors="primary:#545454"
                className="h-24 w-24 sm:h-36 sm:w-36"
              ></lord-icon>
            </div>
          </div>

          <hr className="text-gray-700 " />
          <p className="card-description text-base font-mono font-semibold italic text-gray-500 sm:text-xl">
            A quick overview of my skills,
            <br /> projects, and technical background.
          </p>
          <p className="text-gray-600 font-sans">PDF • Updated 2026</p>
          <a
            href={Ritu_Jha_CV}
            download
            className={`btn inline-flex w-full max-w-xs items-center justify-center gap-2 rounded-full bg-blue-700 px-6 py-3 text-center font-sans text-white transition duration-300 sm:w-fit ${darkMode ? "hover:bg-neutral-200 hover:text-black " : "hover:bg-black hover:text-white"}`}
          >
            Download CV{" "}
            <lord-icon
              src="https://cdn.lordicon.com/gqfozvrp.json"
              trigger="hover"
              colors="primary:#a39cf4"
              style={{ width: "30px", height: "30px" }}
            ></lord-icon>
          </a>
        </div>
      </div>
    </>
  );
};

export default DownloadCv;
