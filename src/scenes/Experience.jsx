import React from "react";
import { motion } from "framer-motion";
import LineGradient from "../components/LineGradient";

const journey = [
  {
    category: "PROFESSIONAL EXPERIENCE",
    number: "01",
    items: [
      {
        title: "Junior Web Engineer",
        place: "Xsphere Co.,ltd",
        period: "2022 – 2023",
        description:
          "Worked on web application development, backend features and database management.",
        skills: ["PHP","React", "Laravel", "MySQL", "APIs"],
        color: "#9F81CD",
      },
      {
        title: "System Engineer",
        place: "Findix Myanmar Co.,ltd",
        period: "2023– 2026",
        description:
          "Develop and maintain web applications while working with backend technologies.",
        skills: ["PHP", "Laravel", "MySQL"],
        color: "#EBB2D6",
      },
    ],
  },
  {
    category: "EDUCATION",
    number: "02",
    items: [
      {
        title: "Bachelor's Degree",
        place: "University Of Foreign Languages, Yangon",
        period: "2014 – 2019",
        description: "Studied English language and literature.",
        color: "#766DC1",
      },
      {
        title: "Associate Degree in Computer Science",
        place: "University of the People",
        period: "2022 – 2025",
        description:
          "Studied computer science and fundamental computing concepts.",
        color: "#9F81CD",
      },
      {
        title: "Japanese Language Student",
        place: "Labo Japanese Language Institute",
        period: "2026 - Present",
        current: true,
        description:
          "Currently studying Japanese language and communication.",
        color: "#EBB2D6",
      },
    ],
  },
];

const Planet = ({ color, index }) => (
  <div id="experiences" className="relative flex items-center justify-center w-16 h-16 shrink-0">
    {/* Orbital ring */}
    <div
      className="absolute w-14 h-7 rounded-full border rotate-[-25deg]"
      style={{ borderColor: `${color}90` }}
    />

    {/* Planet */}
    <div
      className="w-8 h-8 rounded-full relative z-10"
      style={{
        background: `radial-gradient(circle at 30% 25%, white, ${color} 35%, #25204c 100%)`,
        boxShadow: `0 0 15px ${color}, 0 0 35px ${color}70`,
      }}
    />

    {/* Small moon */}
    <div
      className="absolute w-2 h-2 rounded-full"
      style={{
        background: color,
        top: index % 2 === 0 ? "5px" : "45px",
        right: "3px",
        boxShadow: `0 0 10px ${color}`,
      }}
    />
  </div>
);

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative">

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >
        <p className="font-playfait text-4xl font-semibold mb-5">
          My Journey
        </p>

        <LineGradient width="w-1/3 mx-auto" />

        <p className="mt-8 text-yellow-100/70">
          Every step is part of my journey of learning and growth.
        </p>
      </motion.div>

      {/* Timeline */}
      <div className="max-w-5xl mx-auto relative">

        {/* Curved orbital line */}
        <svg
          className="absolute left-5 md:left-8 top-0 h-full w-16 pointer-events-none"
          viewBox="0 0 64 1000"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M32 0 C 65 130, 0 180, 32 300 S 65 470, 32 600 S 0 800, 32 1000"
            stroke="#9F81CD"
            strokeWidth="1.5"
            strokeDasharray="5 8"
            opacity="0.65"
          />
        </svg>

        <div className="relative space-y-20">

          {journey.map((group, groupIndex) => (
            <div key={group.number}>

              {/* Category */}
              <div className="flex items-center gap-5 mb-10">
                <div className="relative z-10 bg-[#101c36]">
                  <Planet color="#EBB2D6" index={groupIndex} />
                </div>

                <div>
                  <p className="text-[#EBB2D6] text-xs tracking-[0.3em]">
                    {group.number} / {group.category}
                  </p>
                  <h2 className="font-playfait text-2xl md:text-3xl mt-2">
                    {group.category === "EDUCATION"
                      ? "Academic Background"
                      : "Professional Experience"}
                  </h2>
                </div>
              </div>

              {/* Entries */}
              <div className="space-y-8">
                {group.items.map((item, index) => (
                  <motion.div
                    key={item.title + item.place}
                    initial={{ opacity: 0, x: 35 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: index * 0.12 }}
                    className="relative flex gap-4 md:gap-8 items-start"
                  >

                    {/* Planet marker */}
                    <div className="relative z-10 bg-[#101c36] rounded-full">
                      <Planet color={item.color} index={index} />
                    </div>

                    {/* Information card */}
                    <div className="flex-1 p-5 md:p-7 rounded-2xl
                      bg-[#101c36]/70 backdrop-blur-md
                      border border-white/10
                      hover:border-[#EBB2D6]/50
                      transition-all duration-300
                      hover:-translate-y-1">

                      <div className="flex flex-wrap justify-between gap-3">
                        <h3 className="text-xl font-semibold">
                          {item.title}
                        </h3>

                        {item.current && (
                          <span className="text-xs text-green-300 border border-green-300/30 px-3 py-1 rounded-full">
                            Currently
                          </span>
                        )}
                      </div>

                      <p className="text-[#EBB2D6] mt-2">
                        {item.place}
                      </p>

                      <p className="text-gray-400 text-sm mt-1">
                        {item.period}
                      </p>

                      <p className="text-yellow-100/70 text-sm leading-relaxed mt-5">
                        {item.description}
                      </p>

                      {item.skills && (
                        <div className="flex flex-wrap gap-2 mt-5">
                          {item.skills.map((skill) => (
                            <span
                              key={skill}
                              className="text-xs px-3 py-2 rounded-lg
                              bg-white/5 border border-white/10
                              text-yellow-100/80"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}

                    </div>
                  </motion.div>
                ))}
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Experience;
