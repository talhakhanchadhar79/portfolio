"use client";

import { useParams } from "next/navigation";
import Link from "next/link";

export default function ProjectPage() {
  const { slug } = useParams();

  const projectData: Record<string, { title: string; description: string; link?: string }> = {
    "nextjs-portfolio": {
      title: "Next.js Portfolio",
      description: "This is a detailed page for my Next.js portfolio project. Built using Next.js & Tailwind CSS.",
      link: "https://github.com/TalhaKhanChandrar009"
    },
    "roblox-gta-game": {
      title: "Roblox GTA Style Game",
      description: "This page describes my Roblox GTA-style open world game project."
    }
  };

  const project = projectData[slug as string];

  if (!project) return <p className="text-white">Project not found!</p>;

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center px-4">
      <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
      <p className="text-gray-300 mb-6">{project.description}</p>
      {project.link && (
        <a href={project.link} target="_blank" className="text-blue-400 hover:underline mb-4">
          Visit Project Repository
        </a>
      )}
      <Link href="/" className="text-gray-400 hover:underline">
        ← Back to Portfolio
      </Link>
    </div>
  );
}
