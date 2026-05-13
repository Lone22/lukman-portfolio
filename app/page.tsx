"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Home() {
   const [menuOpen, setMenuOpen] = useState(false);
   const [activeSection, setActiveSection] = useState("home");

useEffect(() => {
  const handleScroll = () => {
    const sections = ["about", "projects", "designs", "contact"];

    sections.forEach((section) => {
      const element = document.getElementById(section);

      if (element) {
        const rect = element.getBoundingClientRect();

        if (rect.top <= 150 && rect.bottom >= 150) {
          setActiveSection(section);
        }
      }
    });
  };

  window.addEventListener("scroll", handleScroll);
  handleScroll();

  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0B0F19] text-white">

  {/* FLOATING ANIMATED BACKGROUND */}
  <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">

    <motion.div
      animate={{
        x: [0, 80, 0],
        y: [0, 60, 0],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration: 12,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute left-[-120px] top-20 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl"
    />

    <motion.div
      animate={{
        x: [0, -70, 0],
        y: [0, 90, 0],
        scale: [1, 1.15, 1],
      }}
      transition={{
        duration: 14,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute right-[-120px] top-[35%] h-96 w-96 rounded-full bg-purple-600/20 blur-3xl"
    />

    <motion.div
      animate={{
        x: [0, 60, 0],
        y: [0, -70, 0],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: 16,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute bottom-[-120px] left-[35%] h-72 w-72 rounded-full bg-pink-500/10 blur-3xl"
    />

  </div>

      {/* NAVBAR */}
<nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0F19]/80 backdrop-blur-xl">
  <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
    <h1 className="text-xl font-bold tracking-wide">
      Lukman<span className="text-cyan-400">.</span>
    </h1>

    {/* DESKTOP NAV */}
    <div className="hidden items-center gap-8 text-sm md:flex">
      {["about", "projects", "designs", "contact"].map((item) => (
        <a
          key={item}
          href={`#${item}`}
          className={`capitalize transition ${
            activeSection === item
              ? "text-cyan-400"
              : "text-slate-300 hover:text-cyan-400"
          }`}
        >
          {item}
        </a>
      ))}
    </div>

    {/* MOBILE MENU BUTTON */}
    <button
      onClick={() => setMenuOpen(!menuOpen)}
      className="rounded-xl border border-white/10 px-4 py-2 text-sm text-white md:hidden"
    >
      {menuOpen ? "Close" : "Menu"}
    </button>
  </div>

  {/* MOBILE NAV */}
  {menuOpen && (
    <div className="border-t border-white/10 bg-[#0B0F19] px-6 py-5 md:hidden">
      <div className="flex flex-col gap-4">
        {["about", "projects", "designs", "contact"].map((item) => (
          <a
            key={item}
            onClick={() => setMenuOpen(false)}
            href={`#${item}`}
            className={`capitalize transition ${
              activeSection === item
                ? "text-cyan-400"
                : "text-slate-300 hover:text-cyan-400"
            }`}
          >
            {item}
          </a>
        ))}
      </div>
    </div>
  )}
</nav>

      {/* HERO */}
<section className="relative z-10 mx-auto grid min-h-[85vh] max-w-7xl items-center gap-12 px-6 py-16 text-center md:grid-cols-2 md:text-left">
        {/* GLOW EFFECTS */}
        <div className="absolute left-[-120px] top-20 h-72 w-72 rounded-full bg-purple-600/30 blur-3xl" />

        <div className="absolute bottom-20 right-[-120px] h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />

        {/* TEXT */}
        <motion.div
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  className="relative z-10"
>
          <p className="mb-4 inline-block rounded-full border border-cyan-400/30 bg-white/5 px-4 py-2 text-sm text-cyan-300">
            Frontend Developer • Web Designer • AI Student
          </p>

          <h2 className="mb-6 text-5xl font-bold leading-tight md:text-7xl">
            Building modern websites that help brands{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              stand out.
            </span>
          </h2>

          <p className="mb-8 max-w-xl text-lg leading-8 text-slate-300">
            I’m Lukman Akanbi, a frontend developer and creative web designer
            focused on responsive websites, clean UI, graphic designs, and
            AI-powered problem solving.
          </p>

          <div className="flex flex-wrap justify-center gap-4 md:justify-start">
            <a
              href="#projects"
              className="rounded-full bg-cyan-400 px-7 py-3 font-semibold text-[#0B0F19] transition hover:-translate-y-1 hover:bg-cyan-300"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/20 px-7 py-3 font-semibold text-white transition hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-300"
            >
              Hire Me
            </a>
          </div>
        </motion.div>
        </section>

      {/* PROFILE IMAGE + FLOATING BADGES */}
<motion.div
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.8, delay: 0.2 }}
  className="relative z-10 mx-auto flex h-[260px] w-[260px] items-center justify-center rounded-full bg-gradient-to-br from-cyan-400/30 to-purple-600/30 p-2 shadow-2xl shadow-cyan-500/20 sm:h-[330px] sm:w-[330px] md:h-[430px] md:w-[430px]"
>
  <Image
    src="/images/profile.jpg"
    alt="Lukman Akanbi"
    width={430}
    height={430}
    className="h-full w-full rounded-full object-cover"
  />

  <motion.div
    animate={{ y: [0, -10, 0] }}
    transition={{ duration: 3, repeat: Infinity }}
    className="absolute left-0 top-6 rounded-xl border border-cyan-400/30 bg-[#0B0F19]/80 px-3 py-2 text-xs text-cyan-300 shadow-xl backdrop-blur-md sm:-left-6 sm:top-12 sm:px-4 sm:py-3 sm:text-sm"
  >
    Frontend Dev
  </motion.div>

  <motion.div
    animate={{ y: [0, 10, 0] }}
    transition={{ duration: 3.5, repeat: Infinity }}
    className="absolute right-0 top-24 rounded-xl border border-purple-400/30 bg-[#0B0F19]/80 px-3 py-2 text-xs text-purple-300 shadow-xl backdrop-blur-md sm:-right-6 sm:top-28 sm:px-4 sm:py-3 sm:text-sm"
  >
    AI Student
  </motion.div>

  <motion.div
    animate={{ y: [0, -8, 0] }}
    transition={{ duration: 4, repeat: Infinity }}
    className="absolute bottom-6 left-6 rounded-xl border border-pink-400/30 bg-[#0B0F19]/80 px-3 py-2 text-xs text-pink-300 shadow-xl backdrop-blur-md sm:bottom-10 sm:left-8 sm:px-4 sm:py-3 sm:text-sm"
  >
    Web Designer
  </motion.div>
</motion.div>

      {/* ABOUT */}
      <motion.section
  id="about"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7 }}
  viewport={{ once: true }}
  className="mx-auto max-w-7xl px-6 py-24"
>
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl shadow-black/20 md:p-12">

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
            About Me
          </p>

          <h2 className="mb-6 text-3xl font-bold md:text-5xl">
            I combine frontend development, design, and AI learning.
          </h2>

          <p className="max-w-4xl text-lg leading-8 text-slate-300">
            I’m a frontend developer, web designer, and Artificial Intelligence
            student passionate about building clean, responsive, and visually
            appealing digital experiences.
          </p>
        </div>
      </motion.section>

      {/* SKILLS */}
      <motion.section
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7 }}
  viewport={{ once: true }}
  className="mx-auto max-w-7xl px-6 py-20"
>

        <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          Skills
        </p>

        <h2 className="mb-12 text-center text-3xl font-bold md:text-5xl">
          Tools and technologies I work with
        </h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "HTML",
            "CSS",
            "JavaScript",
            "PHP",
            "Tailwind CSS",
            "Next.js",
            "TypeScript",
            "Git/GitHub",
          ].map((skill) => (
            <div
              key={skill}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center text-slate-200 transition duration-300 hover:-translate-y-3 hover:scale-[1.03] hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:shadow-xl hover:shadow-cyan-500/10"
            >
              {skill}
            </div>
          ))}
        </div>
      </motion.section>

      {/* STATS */}
<motion.section
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7 }}
  viewport={{ once: true }}
  className="mx-auto max-w-7xl px-6 py-10"
>
  <div className="grid gap-6 md:grid-cols-4">

    <div className="rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-8 text-center">
      <h3 className="mb-2 text-5xl font-bold text-cyan-300">
        2+
      </h3>

      <p className="text-slate-300">
        Websites Built
      </p>
    </div>

    <div className="rounded-3xl border border-purple-400/20 bg-purple-400/10 p-8 text-center">
      <h3 className="mb-2 text-5xl font-bold text-purple-300">
        10+
      </h3>

      <p className="text-slate-300">
        Graphic Designs
      </p>
    </div>

    <div className="rounded-3xl border border-pink-400/20 bg-pink-400/10 p-8 text-center">
      <h3 className="mb-2 text-5xl font-bold text-pink-300">
        100%
      </h3>

      <p className="text-slate-300">
        Responsive Design
      </p>
    </div>

    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center">
      <h3 className="mb-2 text-5xl font-bold">
        AI
      </h3>

      <p className="text-slate-300">
        Student & Tech Enthusiast
      </p>
    </div>

  </div>
</motion.section>

      {/* PROJECTS */}
      <motion.section
  id="projects"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7 }}
  viewport={{ once: true }}
  className="mx-auto max-w-7xl px-6 py-24"
>

        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          Featured Projects
        </p>

        <h2 className="mb-12 text-3xl font-bold md:text-5xl">
          Projects built from practice and real-world ideas.
        </h2>

        <div className="grid gap-8 md:grid-cols-2">

          {/* KTECH */}
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition hover:-translate-y-2 hover:border-cyan-400/50">

            <div className="h-64 overflow-hidden">
  <Image
    src="/projects/ktech.jpg"
    alt="KTECH Website"
    width={800}
    height={500}
    className="h-full w-full object-cover transition duration-500 hover:scale-110"
  />
</div>

            <div className="p-7">
              <h3 className="mb-3 text-2xl font-bold">
                KTECH Website
              </h3>

              <p className="mb-5 leading-7 text-slate-300">
                A professional tech company website built with PHP, HTML, and
                CSS featuring reusable layouts, animations, and responsive
                design.
              </p>

              <div className="flex flex-wrap gap-3 text-sm text-cyan-300">
                <span>PHP</span>
                <span>HTML</span>
                <span>CSS</span>
                <span>Responsive Design</span>
              </div>
            </div>
          </div>

          {/* YOGURT */}
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition duration-300 hover:-translate-y-3 hover:border-purple-400/50 hover:shadow-2xl hover:shadow-purple-500/10">

            <div className="h-64 overflow-hidden">
  <Image
    src="/projects/yogurt.jpg"
    alt="Yogurt Bliss Website"
    width={800}
    height={500}
    className="h-full w-full object-cover transition duration-500 hover:scale-110"
  />
</div>

            <div className="p-7">
              <h3 className="mb-3 text-2xl font-bold">
                Yogurt Bliss Website
              </h3>

              <p className="mb-5 leading-7 text-slate-300">
                A modern yogurt brand website with responsive layouts,
                animations, gallery pages, and beautiful food-brand UI design.
              </p>

              <div className="flex flex-wrap gap-3 text-sm text-purple-300">
                <span>PHP</span>
                <span>HTML</span>
                <span>CSS</span>
                <span>Animations</span>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

            {/* GRAPHIC DESIGNS */}
      <motion.section
  id="designs"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7 }}
  viewport={{ once: true }}
  className="mx-auto max-w-7xl px-6 py-24"
>
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          Graphic Designs
        </p>

        <h2 className="mb-12 text-3xl font-bold md:text-5xl">
          Creative branding and design works.
        </h2>

        <div className="grid gap-8 md:grid-cols-3">

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition duration-300 hover:-translate-y-3 hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-500/10">
            <Image
  src="/designs/flyer1.jpg"
  alt="Flyer Design"
  width={500}
  height={500}
  className="h-full w-full object-cover transition duration-500 hover:scale-110"
/>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition duration-300 hover:-translate-y-3 hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-500/10">
            <Image
  src="/designs/logo1.jpg"
  alt="Flyer Design"
  width={500}
  height={500}
  className="h-full w-full object-cover transition duration-500 hover:scale-110"
/>
          </div>

          <div  className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition duration-300 hover:-translate-y-3 hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-500/10">
            <Image
  src="/designs/banner1.jpg"
  alt="Flyer Design"
  width={500}
  height={500}
  className="h-full w-full object-cover transition duration-500 hover:scale-110"
/>
          </div>

        </div>
      </motion.section>

      {/* SERVICES */}
<motion.section
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7 }}
  viewport={{ once: true }}
  className="mx-auto max-w-7xl px-6 py-24"
>

  <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
    Services
  </p>

  <h2 className="mb-12 text-3xl font-bold md:text-5xl">
    What I can help you with.
  </h2>

  <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

    {/* CARD 1 */}
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition duration-300 hover:-translate-y-3 hover:scale-[1.03] hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-500/10">

      <h3 className="mb-4 text-2xl font-bold">
        Web Development
      </h3>

      <p className="leading-7 text-slate-300">
        Responsive and modern websites built for businesses and brands.
      </p>

    </div>

    {/* CARD 2 */}
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition duration-300 hover:-translate-y-3 hover:scale-[1.03] hover:border-purple-400/50 hover:shadow-2xl hover:shadow-purple-500/10">

      <h3 className="mb-4 text-2xl font-bold">
        UI/UX Design
      </h3>

      <p className="leading-7 text-slate-300">
        Clean user-focused interfaces with modern aesthetics.
      </p>

    </div>

    {/* CARD 3 */}
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition duration-300 hover:-translate-y-3 hover:scale-[1.03] hover:border-pink-400/50 hover:shadow-2xl hover:shadow-pink-500/10">

      <h3 className="mb-4 text-2xl font-bold">
        Branding
      </h3>

      <p className="leading-7 text-slate-300">
        Logos, flyers, and creative visual identity designs.
      </p>

    </div>

    {/* CARD 4 */}
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition duration-300 hover:-translate-y-3 hover:scale-[1.03] hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-500/10">

      <h3 className="mb-4 text-2xl font-bold">
        Frontend Development
      </h3>

      <p className="leading-7 text-slate-300">
        Interactive frontend interfaces using modern technologies.
      </p>

    </div>

  </div>

</motion.section>

{/* AI JOURNEY */}
<motion.section
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7 }}
  viewport={{ once: true }}
  className="mx-auto max-w-7xl px-6 py-24"
>
  <div className="grid gap-10 rounded-[40px] border border-white/10 bg-white/[0.04] p-8 md:grid-cols-2 md:p-12">
    
    <div>
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
        AI Journey
      </p>

      <h2 className="mb-6 text-3xl font-bold md:text-5xl">
        Combining frontend creativity with Artificial Intelligence.
      </h2>

      <p className="text-lg leading-8 text-slate-300">
        As an Artificial Intelligence student, I’m exploring how AI can be used
        to build smarter digital products, improve user experiences, and solve
        real-world problems through technology.
      </p>
    </div>

    <div className="grid gap-5 sm:grid-cols-2">
      <div className="rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-6">
        <h3 className="mb-3 text-xl font-bold text-cyan-300">
          AI Learning
        </h3>
        <p className="text-slate-300">
          Exploring machine learning, intelligent systems, and automation.
        </p>
      </div>

      <div className="rounded-3xl border border-purple-400/20 bg-purple-400/10 p-6">
        <h3 className="mb-3 text-xl font-bold text-purple-300">
          Problem Solving
        </h3>
        <p className="text-slate-300">
          Using technology to think creatively and build useful solutions.
        </p>
      </div>

      <div className="rounded-3xl border border-pink-400/20 bg-pink-400/10 p-6">
        <h3 className="mb-3 text-xl font-bold text-pink-300">
          Cybersecurity Interest
        </h3>
        <p className="text-slate-300">
          Interested in secure systems and AI-powered threat detection.
        </p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
        <h3 className="mb-3 text-xl font-bold">
          Future Focus
        </h3>
        <p className="text-slate-300">
          Building smart, modern, and user-centered digital products.
        </p>
      </div>
    </div>

  </div>
</motion.section>

     {/* CONTACT */}
<motion.section
  id="contact"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7 }}
  viewport={{ once: true }}
  className="mx-auto max-w-7xl px-6 py-24"
>

  <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 p-10 md:p-16">

    {/* GLOW EFFECTS */}
    <div className="absolute left-[-100px] top-[-100px] h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />

    <div className="absolute bottom-[-120px] right-[-120px] h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />

    <div className="relative z-10">

      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
        Contact
      </p>

      <h2 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">
        Let’s build something amazing together.
      </h2>

      <p className="mb-10 max-w-3xl text-lg leading-8 text-slate-300">
        I’m available for frontend development, website design,
        branding, UI/UX projects, and creative digital work.
      </p>

      <div className="flex flex-wrap gap-5">

        {/* EMAIL */}
        <a
          href="mailto:kolawolehayhormikun@gmail.com"
          className="rounded-full bg-cyan-400 px-7 py-3 font-semibold text-[#0B0F19] transition duration-300 hover:-translate-y-2 hover:bg-cyan-300 hover:shadow-xl hover:shadow-cyan-500/20"
        >
          Email Me
        </a>

        {/* GITHUB */}
        <a
          href="https://github.com/Lone22"
          target="_blank"
          className="rounded-full border border-white/20 px-7 py-3 font-semibold text-white transition duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:text-cyan-300 hover:shadow-xl hover:shadow-cyan-500/10"
        >
          GitHub
        </a>

        {/* LINKEDIN */}
        <a
          href="https://linkedin.com/"
          target="_blank"
          className="rounded-full border border-white/20 px-7 py-3 font-semibold text-white transition duration-300 hover:-translate-y-2 hover:border-purple-400 hover:text-purple-300 hover:shadow-xl hover:shadow-purple-500/10"
        >
          LinkedIn
        </a>

      </div>

    </div>

  </div>

</motion.section>

      {/* FOOTER */}
<footer className="border-t border-white/10 px-6 py-10">
  <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
    <div>
      <h2 className="text-2xl font-bold">
        Lukman<span className="text-cyan-400">.</span>
      </h2>

      <p className="mt-2 text-sm text-slate-500">
        Frontend Developer • Web Designer • AI Student
      </p>
    </div>

    <div className="flex flex-wrap justify-center gap-5 text-sm text-slate-400">
      <a href="#about" className="transition hover:text-cyan-400">
        About
      </a>

      <a href="#projects" className="transition hover:text-cyan-400">
        Projects
      </a>

      <a href="#designs" className="transition hover:text-cyan-400">
        Designs
      </a>

      <a href="#contact" className="transition hover:text-cyan-400">
        Contact
      </a>
    </div>

    <p className="text-sm text-slate-500">
      © 2026 Lukman Akanbi. Built with Next.js & Tailwind CSS.
    </p>
  </div>
</footer>
    </main>
  );
}