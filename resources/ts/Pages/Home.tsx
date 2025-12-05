// Portfolio.jsx
import React, { useRef } from "react";

import { motion, useScroll, useTransform, useInView, Variants} from "framer-motion";

/* =========================
   Animation variants
   ========================= */
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.6, -0.05, 0.01, 0.99] },
  },
};

const sectionStagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.12,
    },
  },
};

const itemVariant = {
  hidden: { y: 28, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 120, damping: 14 },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.45 } },
};

/* =========================
   AnimatedSection helper
   ========================= */
function AnimatedSection({ children, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={fadeInUp}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* =========================
   Data
   ========================= */
const skillGroups = [
  {
    title: "Backend",
    skills: ["PHP (Laravel, CodeIgniter)", "RESTful API Development"],
  },
  {
    title: "Database",
    skills: ["MySQL / MariaDB", "Perancangan", "Normalisasi", "Query Optimization"],
  },
  {
    title: "Frontend Dasar",
    skills: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Metodologi",
    skills: ["Clean Code", "Software Development Life Cycle (SDLC)"],
  },
  {
    title: "Design",
    skills: ["Figma", "Corel Draw"],
  },
];

const projects = [
  { id: 1, title: "Project Satu", desc: "Deskripsi singkat project." },
  { id: 2, title: "Project Dua", desc: "Deskripsi singkat project." },
  { id: 3, title: "Project Tiga", desc: "Deskripsi singkat project." },
];

/* =========================
   Main Component
   ========================= */
export default function Portfolio() {
  const { scrollYProgress } = useScroll();
  const headerBg = useTransform(
    scrollYProgress,
    [0, 0.06],
    ["rgba(255,253,242,0)", "rgba(255,253,242,0.95)"]
  );

  return (
    <div className="bg-[#FFFDF2] text-black min-h-screen">
      {/* HEADER */}
      <motion.header
        style={{ backgroundColor: headerBg }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-black/10 py-4 px-6 flex justify-between items-center backdrop-blur-sm"
      >
        <motion.h1
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xl font-semibold"
        >
          Nama Kamu
        </motion.h1>

        <motion.nav
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="space-x-6 text-sm"
        >
          {["Home", "Projects", "Contact"].map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.18 }}
              className="hover:underline inline-block"
            >
              {item}
            </motion.a>
          ))}
        </motion.nav>
      </motion.header>

      {/* HERO */}
      <section className="pt-28 pb-20 px-6 md:px-20 bg-gradient-to-b from-gray-50 via-white to-gray-50">
        <motion.div
          variants={sectionStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-120px" }}
          className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8"
        >
          <motion.div variants={fadeInUp} className="lg:col-span-5 self-center">
            <h1 className="text-3xl sm:text-4xl xl:text-5xl font-bold text-gray-900">
              Hey there — I am Fajar, Fullstack Web Developer
            </h1>
            <p className="mt-5 text-gray-600 text-base leading-7">
              Saya memiliki minat di Fullstack Web Development (Laravel, Tailwind, API, dan optimasi DB).
            </p>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="inline-block mt-8 px-8 py-3 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 shadow-md"
            >
              Mari Berkenalan
            </motion.a>
          </motion.div>

          <motion.div variants={fadeInUp} className="lg:col-span-7 self-end">
            <img
              src="https://landingfoliocom.imgix.net/store/collection/clarity-blog/images/hero/1/author.png"
              alt="Hero"
              className="w-full mx-auto max-w-md lg:max-w-none"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* SKILLS */}
      <section className="px-6 md:px-20 py-20">
        <AnimatedSection>
          <h2 className="text-5xl font-bold mb-12">Skills</h2>
        </AnimatedSection>

        <motion.div
          variants={sectionStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-120px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillGroups.map((group) => (
            <motion.div
              key={group.title}
              variants={itemVariant}
              className="border border-black/10 rounded-xl p-6 shadow-sm bg-white"
            >
              <h3 className="text-2xl font-semibold mb-4">{group.title}</h3>
              <div className="space-y-2">
                {group.skills.map((skill) => (
                  <motion.p
                    key={skill}
                    variants={itemVariant}
                    whileHover={{ x: 6 }}
                    className="text-gray-700"
                  >
                    • {skill}
                  </motion.p>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-6 md:px-20 py-20">
        <AnimatedSection>
          <h2 className="text-3xl font-bold mb-10">Projects</h2>
        </AnimatedSection>

        <motion.div
          variants={sectionStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-120px" }}
          className="grid md:grid-cols-3 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={scaleIn}
              whileHover={{ y: -8 }}
              className="border border-black/10 rounded-lg overflow-hidden hover:shadow-md transition bg-[#FFFDF2] cursor-pointer"
            >
              <div className="h-40 bg-black/10" />
              <div className="p-4">
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="text-black/70 mt-2 text-sm">{project.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <AnimatedSection className="mt-10">
          <motion.a
            href="/projects"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="px-6 py-3 border border-black hover:bg-black hover:text-[#FFFDF2] transition inline-block"
          >
            Tampilkan Semua
          </motion.a>
        </AnimatedSection>
      </section>

      {/* CONTACT CTA */}
      <section id="contact" className="px-6 md:px-20 py-20 text-center">
        <AnimatedSection>
          <h2 className="text-3xl font-bold mb-6">Let's Work Together</h2>
          <p className="text-black/70 max-w-xl mx-auto mb-10">
            Jika kamu membutuhkan website profesional dengan desain clean dan performa tinggi, silahkan hubungi saya.
          </p>
          <motion.a
            href="/contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border border-black hover:bg-black hover:text-[#FFFDF2] transition inline-block"
          >
            Contact Me
          </motion.a>
        </AnimatedSection>
      </section>
    </div>
  );
}
