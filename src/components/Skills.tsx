'use client';

import { motion } from 'framer-motion';
import { Section, Card } from '@/components/ui';
import { Code2, Brain, Palette, Server, Briefcase } from 'lucide-react';

const skills = [
  {
    icon: <Code2 size={32} className="text-cyan-400" />,
    title: "Full-Stack Product Development",
    description: "Building functional, complex products like 'FindEducation' and 'Nur'. Experience with HTML, CSS, React, and 3D environments (Three.js).",
  },
  {
    icon: <Brain size={32} className="text-purple-400" />,
    title: "AI Integration & Engineering",
    description: "Embedding AI features into apps (RAG-style databases, AI counselors). Expert in prompt engineering and orchestration.",
  },
  {
    icon: <Palette size={32} className="text-pink-400" />,
    title: "UI/UX Design & Prototyping",
    description: "Translating abstract ideas into visual wireframes using Figma. Designing user interfaces and experiences before development.",
  },
  {
    icon: <Server size={32} className="text-green-400" />,
    title: "IT Operations & Workflow Management",
    description: "Experience as an IT Manager. Organizing complex data and workflows using Notion.",
  },
  {
    icon: <Briefcase size={32} className="text-yellow-400" />,
    title: "Freelance Digital Services",
    description: "Packaging technical skills into sellable services on Fiverr. Managing client requirements and commercial tech delivery.",
  },
];

export default function Skills() {
  return (
    <Section id="skills" className="relative z-10">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-bold text-white mb-12"
      >
        Expertise
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Card className="h-full flex flex-col items-start hover:bg-white/10 hover:scale-105 transform transition-all">
              <div className="mb-4">{skill.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{skill.title}</h3>
              <p className="text-gray-400">{skill.description}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
