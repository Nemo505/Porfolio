
import React from "react";
import { motion } from "framer-motion";
import LineGradient from "../components/LineGradient";

const skillCategories = [
    {
        title: "Frontend",
        description: "Building responsive and interactive user interfaces.",
        skills: [
            "JavaScript",
            "React",
            "HTML / CSS",
            "Tailwind CSS",
            "Bootstrap",
        ],
    },
    {
        title: "Backend",
        description: "Developing server-side applications and APIs.",
        skills: [
            "PHP",
            "Laravel",
            "REST APIs",
            "Ajax / jQuery",
            "JWT Authentication",
        ],
    },
    {
        title: "Database & Development Tools",
        description: "Managing databases and development environments.",
        skills: [
            "MySQL",
            "MongoDB",
            "XAMPP",
            "Laragon",
        ],
    },
];

const Skills = () => {
    return (
        <section id="skills" className="py-24">

            {/* Heading */}
            <div className="flex justify-center">
                <motion.div
                    className="md:w-2/3 mt-10"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.8 }}
                >
                    <p className="font-playfait text-center font-semibold text-4xl mb-5">
                        Technical Skills
                    </p>

                    <LineGradient width="w-1/3 mx-auto" />

                    <p className="mt-10 mb-12 text-center leading-loose">
                        Technologies and tools I use to build applications.
                    </p>
                </motion.div>
            </div>

            {/* Skill Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

                {skillCategories.map((category, index) => (
                    <motion.div
                        key={category.title}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                            duration: 0.6,
                            delay: index * 0.2,
                        }}
                        whileHover={{ y: -8 }}
                        className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-7 hover:border-[#EBB2D6]/60 transition-colors duration-300"
                    >

                        <h3 className="font-playfait text-xl font-semibold mb-3">
                            {category.title}
                        </h3>

                        <p className="text-sm text-gray-400 mb-7">
                            {category.description}
                        </p>

                        <div className="flex flex-wrap gap-3">
                            {category.skills.map((skill) => (
                                <span
                                    key={skill}
                                    className="px-4 py-2 rounded-lg text-sm border border-white/10 bg-white/5 hover:bg-[#EBB2D6]/10 hover:border-[#EBB2D6]/50 transition-all duration-300"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>

                    </motion.div>
                ))}

            </div>
        </section>
    );
};

export default Skills;
