'use client';

import { motion } from 'framer-motion';
import { Section, Card } from '@/components/ui';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: "FindEducation",
    description: "A comprehensive educational platform featuring an AI counselor to guide students.",
    tech: ["React", "AI Integration", "Web"],
    link: "#",
  },
  {
    title: "Nur",
    description: "An Islamic AI chatbot utilizing RAG-style scholarly databases for accurate information.",
    tech: ["AI", "RAG", "Chatbot"],
    link: "#",
  },
  {
    title: "Minecraft Clone",
    description: "A 3D procedural terrain generator with day/night cycles built using Three.js.",
    tech: ["Three.js", "WebGL", "3D Graphics"],
    link: "#",
  },
];

export default function Projects() {
  return (
    <Section id="projects" className="relative z-10">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-bold text-white mb-12"
      >
        Projects
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Card className="h-full flex flex-col group cursor-pointer">
              <div className="h-48 bg-gradient-to-br from-gray-800 to-black rounded-lg mb-4 flex items-center justify-center group-hover:from-gray-700 group-hover:to-gray-900 transition-colors">
                <span className="text-gray-500 font-mono text-sm">Project Preview</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
              <p className="text-gray-400 mb-4 flex-grow">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs px-2 py-1 bg-white/10 rounded-full text-cyan-300">
                    {t}
                  </span>
                ))}
              </div>
              <a href={project.link} className="flex items-center gap-2 text-white hover:text-cyan-400 transition-colors">
                View Project <ExternalLink size={16} />
              </a>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
