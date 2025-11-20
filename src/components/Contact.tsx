'use client';

import { motion } from 'framer-motion';
import { Section, Card } from '@/components/ui';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <Section id="contact" className="relative z-10 pb-32">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-bold text-white mb-12"
      >
        Get in Touch
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.6 }}
           viewport={{ once: true }}
        >
          <Card className="h-full flex flex-col items-center justify-center text-center space-y-6">
             <h3 className="text-2xl font-bold text-white">GitHub Activity</h3>
             <p className="text-gray-400">Check out my latest commits and contributions.</p>
             <div className="w-full overflow-hidden rounded-lg">
               <img
                 src="https://github-readme-stats.vercel.app/api?username=alauddinGen-Z&show_icons=true&theme=dark&bg_color=00000000&hide_border=true"
                 alt="GitHub Stats"
                 className="w-full"
               />
             </div>
             <a
               href="https://github.com/alauddinGen-Z"
               target="_blank"
               rel="noopener noreferrer"
               className="flex items-center gap-2 text-white hover:text-cyan-400 transition-colors"
             >
               <Github size={20} /> github.com/alauddinGen-Z
             </a>
          </Card>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, x: 50 }}
           whileInView={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.6 }}
           viewport={{ once: true }}
        >
           <Card className="h-full flex flex-col justify-center space-y-8">
             <div>
               <h3 className="text-2xl font-bold text-white mb-4">Contact Me</h3>
               <p className="text-gray-400">
               I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
               </p>
             </div>

             <div className="space-y-4">
               <a href="#" className="flex items-center gap-4 text-white hover:text-cyan-400 transition-colors p-4 bg-white/5 rounded-lg">
                 <Mail size={24} />
                 <span>alauddin@example.com</span>
               </a>
               <a href="#" className="flex items-center gap-4 text-white hover:text-cyan-400 transition-colors p-4 bg-white/5 rounded-lg">
                 <Linkedin size={24} />
                 <span>LinkedIn Profile</span>
               </a>
             </div>
           </Card>
        </motion.div>
      </div>
    </Section>
  );
}
