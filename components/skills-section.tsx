"use client";

import { motion, type Variants } from "framer-motion";

const skillsData = [
  {
    category: "Blockchain",
    skills: ["Solana", "Arc Network", "Inco FHE", "Jupiter", "Bags API", "dFlow"],
  },
  {
    category: "Frontend",
    skills: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Mobile",
    skills: ["Android", "Solana Mobile Stack", "Seeker"],
  },
  {
    category: "Tools & Infrastructure",
    skills: ["Solidity", "Anchor", "Web3.js", "TypeScript", "Vercel", "Git"],
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] },
  },
};

const skillPillVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
  hover: {
    scale: 1.05,
    backgroundColor: "rgba(0, 240, 255, 0.12)",
    borderColor: "rgba(0, 240, 255, 0.5)",
    boxShadow: "0 0 15px rgba(0, 240, 255, 0.25)",
    transition: { duration: 0.2 },
  },
};

export function SkillsSection() {
  return (
    <section id="skills" className="mt-32">
      <div className="mb-12">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
        >
          Tech <span className="text-primary italic">Stack</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-4 max-w-2xl text-foreground/60"
        >
          A battle-tested arsenal for building performant blockchain applications, mobile tools and privacy protocols.
        </motion.p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 gap-10 md:grid-cols-2"
      >
        {skillsData.map((group) => (
          <motion.div key={group.category} variants={itemVariants} className="flex flex-col gap-4">
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-foreground/40">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {group.skills.map((skill) => (
                <motion.span
                  key={skill}
                  variants={skillPillVariants}
                  whileHover="hover"
                  className="cursor-default rounded-full border border-white/5 bg-white/[0.03] px-5 py-2 text-sm font-medium text-foreground/80 transition-shadow"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
