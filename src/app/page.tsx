"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Github, Mail, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-950 text-white overflow-x-hidden font-sans">

      {/* HERO SECTION */}
      <section className="relative flex flex-col items-center justify-center text-center py-32 px-6">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_40%)] animate-pulse-slow" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <Image
            src="/talha1.jpeg"
            alt="Talha Khan"
            width={180}
            height={180}
            className="rounded-full border-4 border-white/20 shadow-2xl mx-auto hover:scale-105 transition-transform duration-500"
          />

          <h1 className="text-5xl md:text-6xl font-extrabold mt-8 tracking-tight animate-fadeIn">
            Talha Khan
          </h1>

          <p className="text-gray-400 mt-5 text-lg max-w-2xl mx-auto leading-relaxed animate-fadeIn delay-200">
            Student Web Developer crafting <span className="text-white font-semibold">premium</span>,
            fast and modern web experiences with <span className="text-white font-semibold">Next.js</span>,
            <span className="text-white font-semibold"> React</span> &
            <span className="text-white font-semibold"> Tailwind CSS</span>.
          </p>

          <div className="flex flex-wrap gap-4 justify-center mt-10">
            <a
              href="mailto:talhakhanchadhar79@gmail.com"
              className="px-7 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition flex items-center gap-2"
            >
              <Mail size={18} /> Contact Me
            </a>

            <Link
            href= "/op"
              className="px-7 py-3 rounded-xl border border-white/30 hover:bg-white/10 transition flex items-center gap-2"
            >
              View Projects <ArrowRight size={18} />
            </Link >
          </div>
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-8"
        >
          About Me
        </motion.h2>

        <p className="text-gray-300 leading-relaxed text-lg max-w-3xl">
          I am a passionate student developer focused on building clean,
          responsive, animated interfaces. I love turning ideas into real
          products and constantly strive to grow as a full-stack developer.
        </p>
      </section>

      {/* SKILLS SECTION */}
      <section className="bg-white/5 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12">Skills</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS", "Git", "VS Code"].map(
              (skill) => (
                <motion.div
                  key={skill}
                  whileHover={{ scale: 1.1, rotate: 1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="bg-gray-900 rounded-2xl py-5 text-center font-semibold shadow-2xl hover:shadow-white/30 cursor-pointer"
                >
                  {skill}
                </motion.div>
              )
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-12 text-center text-gray-400">
        <p>© {new Date().getFullYear()} Talha Khan. All rights reserved.</p>
        <div className="flex justify-center gap-6 mt-6">
          <a
            href="https://github.com/talhakhanchadhar79"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            <Github />
          </a>
          <a
            href="mailto:talhakhanchadhar79@gmail.com"
            className="hover:text-white transition"
          >
            <Mail />
          </a>
        </div>
      </footer>
    </main>
  );
}


