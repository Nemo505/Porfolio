import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "../projectData";
import CancelIcon from "@mui/icons-material/Cancel";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="scroll-mt-24 py-24">

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-5/6 mx-auto mb-16"
      >
        <p className="text-sm tracking-[0.4em] text-purple-300 text-center mb-4">
          WHAT I'VE CREATED
        </p>

        <h2 className="text-5xl md:text-6xl font-playfait text-center text-white">
          Selected Projects
        </h2>

        <p className="text-gray-400 text-center mt-5 max-w-xl mx-auto">
          A collection of projects where I turn ideas into practical
          applications and explore new technologies.
        </p>
      </motion.div>

      {/* Project Cards */}
      <div className="w-5/6 mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">

        {projects.map((project, index) => (
          <motion.button
            type="button"
            key={project.id}
            onClick={() => setSelectedProject(project)}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            className="group text-left relative overflow-hidden rounded-2xl
              border border-white/10 bg-slate-950/60
              hover:border-purple-400/60 transition-all duration-300
              shadow-lg hover:shadow-purple-900/30"
          >

            {/* Project Image */}
            <div className="relative h-56 overflow-hidden bg-slate-900">
              <img
                src={project.img}
                alt={project.title}
                className="w-full h-full object-cover opacity-80
                  group-hover:opacity-100 group-hover:scale-105
                  transition-all duration-500"
              />

              <div className="absolute inset-0 bg-gradient-to-t
                from-slate-950 via-transparent to-transparent" />

              <span className="absolute top-5 left-5 text-sm
                tracking-widest text-purple-200">
                PROJECT 0{index + 1}
              </span>

              <span className="absolute top-5 right-5 w-9 h-9
                rounded-full border border-white/30 flex items-center
                justify-center text-white group-hover:bg-purple-500
                transition-all">
                <ArrowOutwardIcon fontSize="small" />
              </span>
            </div>

            {/* Project Information */}
            <div className="p-7">
              <h3 className="text-2xl font-semibold text-white mb-3
                group-hover:text-purple-300 transition-colors">
                {project.title}
              </h3>

              <p className="text-gray-400 text-sm leading-7 line-clamp-2">
                {project.desc}
              </p>

              <div className="mt-6 flex items-center gap-3 text-purple-300
                text-sm tracking-wide">
                <span>EXPLORE PROJECT</span>
                <span className="group-hover:translate-x-2 transition-transform">
                  →
                </span>
              </div>
            </div>

          </motion.button>
        ))}

      </div>

      {/* Project Details Popup */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center
              bg-black/80 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >

            <motion.div
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto
                rounded-2xl border border-purple-400/30
                bg-slate-950 shadow-2xl shadow-purple-900/30"
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 text-white
                  hover:text-purple-300 transition-colors"
                aria-label="Close project details"
              >
                <CancelIcon fontSize="large" />
              </button>

              {/* Image */}
              <img
                src={selectedProject.img}
                alt={selectedProject.title}
                className="w-full max-h-80 object-cover"
              />

              {/* Details */}
              <div className="p-8">
                <p className="text-purple-300 text-xs tracking-[0.3em] mb-3">
                  PROJECT DETAILS
                </p>

                <h3 className="text-3xl font-playfait text-white mb-5">
                  {selectedProject.title}
                </h3>

                <p className="text-gray-300 leading-8">
                  {selectedProject.desc}
                </p>

                {selectedProject.href && (
                  <a
                    href={selectedProject.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-8
                      px-6 py-3 rounded-full border border-purple-400/50
                      text-purple-200 hover:bg-purple-500/20
                      transition-all"
                  >
                    View on GitHub
                    <ArrowOutwardIcon fontSize="small" />
                  </a>
                )}
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Projects;
