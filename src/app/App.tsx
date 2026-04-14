import { motion, AnimatePresence } from "motion/react";
import { Github, Linkedin, Mail, Code2, Gamepad2, Trophy, Cpu, BookOpen, X } from "lucide-react";
import { useState } from "react";

export default function App() {
  const [selectedAnime, setSelectedAnime] = useState<string | null>(null);
  const skills = [
    "React", "TypeScript", "Node.js", "Python", "Docker",
    "AWS", "PostgreSQL", "Git", "Linux", "REST APIs"
  ];

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack aplikasi e-commerce dengan React & Node.js",
      tech: "React, Node.js, MongoDB"
    },
    {
      title: "AI Chatbot",
      description: "Chatbot cerdas menggunakan Natural Language Processing",
      tech: "Python, TensorFlow, FastAPI"
    },
    {
      title: "DevOps Pipeline",
      description: "Automated CI/CD pipeline untuk deployment aplikasi",
      tech: "Docker, Jenkins, Kubernetes"
    }
  ];

  const gaming = [
    { achievement: "Apex Legends Predator", detail: "Season 20" },
    { achievement: "CS:GO Global Elite", detail: "2000+ Hours" },
    { achievement: "Steam Level 24", detail: "7 Years of Service" }
  ];

  const animeNovels = [
    {
      id: "anime",
      title: "Anime Favorit",
      type: "Anime Collection",
      list: [
        "Class de 2-banme ni Kawaii Onnanoko to Tomodachi ni Natta",
        "Gimai Seikatsu",
        "Spy x Family",
        "Bocchi the Rock!",
        "Frieren: Beyond Journey's End"
      ]
    },
    {
      id: "novel",
      title: "Light Novel & Manga Favorit",
      type: "Reading Collection",
      list: [
        "Shibou Yuugi",
        "Class de 2-banme ni Kawaii Onnanoko to Tomodachi ni Natta",
        "Gimai Seikatsu",
        "Mushoku Tensei",
        "Overlord"
      ]
    }
  ];

  return (
    <div className="size-full bg-[#0a0a0f] text-white overflow-x-hidden">
      {/* Hero Section - Full Bleed */}
      <section className="relative h-screen w-full flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1642791401714-a0d4e02d4bb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBzZXR1cCUyMGRlc2slMjBuZW9uJTIwbGlnaHRzfGVufDF8fHx8MTc3NTgzNjk0OHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Gaming Setup"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-[#0a0a0f]/90 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="inline-block mb-6"
            >
              <span className="text-[#00ffff] uppercase tracking-[0.3em] font-medium">
                Gamer • Developer
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mb-6 max-w-3xl"
              style={{
                fontSize: 'clamp(3rem, 8vw, 7rem)',
                fontWeight: 700,
                lineHeight: 0.95,
                letterSpacing: '-0.02em'
              }}
            >
              Rifki
              <br />
              <span className="text-[#00ffff]">Budiyanto</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="text-gray-400 mb-10 max-w-lg"
              style={{ fontSize: '1.125rem', lineHeight: 1.6 }}
            >
              Full-stack developer dengan passion di gaming competitive.
              Membangun aplikasi web modern di siang hari, grinding ranked di malam hari.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="flex gap-4"
            >
              <a
                href="#contact"
                className="px-8 py-4 bg-[#00ffff] text-black uppercase tracking-wider transition-all hover:bg-[#00ffff]/90 hover:shadow-[0_0_30px_rgba(0,255,255,0.5)]"
                style={{ fontWeight: 600 }}
              >
                Hubungi Saya
              </a>
              <a
                href="#projects"
                className="px-8 py-4 border-2 border-[#00ffff] text-[#00ffff] uppercase tracking-wider transition-all hover:bg-[#00ffff]/10"
                style={{ fontWeight: 600 }}
              >
                Lihat Karya
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-[#00ffff]/50 rounded-full flex items-start justify-center p-2"
          >
            <div className="w-1 h-3 bg-[#00ffff] rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-32 px-8 md:px-16 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <span className="text-[#00ffff] uppercase tracking-[0.2em] mb-4 block">
                Tentang Saya
              </span>
              <h2
                className="mb-6"
                style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700, lineHeight: 1.1 }}
              >
                Passion di Code & Gaming
              </h2>
              <p className="text-gray-400 mb-6" style={{ lineHeight: 1.8 }}>
                Saya seorang full-stack developer dengan 5+ tahun pengalaman membangun
                aplikasi web modern. Keahlian saya mencakup React, Node.js, dan cloud infrastructure.
              </p>
              <p className="text-gray-400 mb-6" style={{ lineHeight: 1.8 }}>
                Di luar coding, saya kompetitif gamer yang aktif di esports scene.
                Pengalaman gaming mengajarkan saya tentang strategi, teamwork, dan adaptasi cepat—
                skills yang juga saya bawa ke dalam development.
              </p>
              <div className="flex gap-6 mt-8">
                <div>
                  <div className="text-[#00ffff] mb-1" style={{ fontSize: '2.5rem', fontWeight: 700 }}>5+</div>
                  <div className="text-gray-400">Tahun Coding</div>
                </div>
                <div className="w-px bg-[#00ffff]/20" />
                <div>
                  <div className="text-[#00ffff] mb-1" style={{ fontSize: '2.5rem', fontWeight: 700 }}>3K+</div>
                  <div className="text-gray-400">Gaming Hours</div>
                </div>
                <div className="w-px bg-[#00ffff]/20" />
                <div>
                  <div className="text-[#00ffff] mb-1" style={{ fontSize: '2.5rem', fontWeight: 700 }}>50+</div>
                  <div className="text-gray-400">Projects</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1759661881353-5b9cc55e1cf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjB0ZWNobm9sb2d5JTIwY29kaW5nfGVufDF8fHx8MTc3NTgzNjk0OHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Coding"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 border-2 border-[#00ffff]/30 -translate-x-4 -translate-y-4 pointer-events-none" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section className="py-32 px-8 md:px-16 bg-[#0f0f14]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#00ffff] uppercase tracking-[0.2em] mb-4 block">
              Tech Stack
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }}>
              Skills & Technologies
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                  borderColor: "rgba(0, 255, 255, 1)",
                  boxShadow: "0 0 20px rgba(0, 255, 255, 0.3)"
                }}
                className="p-6 border border-[#00ffff]/20 bg-[#0a0a0f]/50 backdrop-blur-sm text-center transition-all cursor-pointer"
              >
                <div style={{ fontWeight: 600 }}>{skill}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-8 md:px-16">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="text-[#00ffff] uppercase tracking-[0.2em] mb-4 block">
              Portfolio
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }}>
              Featured Projects
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden mb-6 h-64 bg-gradient-to-br from-[#00ffff]/10 to-[#0a0a0f] border border-[#00ffff]/20 flex items-center justify-center">
                  <Code2 className="w-16 h-16 text-[#00ffff]/40 group-hover:text-[#00ffff] transition-colors" />
                  <div className="absolute inset-0 bg-[#00ffff]/0 group-hover:bg-[#00ffff]/5 transition-colors" />
                </div>
                <h3 className="mb-3" style={{ fontSize: '1.5rem', fontWeight: 600 }}>
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="text-[#00ffff] text-sm">{project.tech}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gaming Achievements */}
      <section className="py-32 px-8 md:px-16 bg-[#0f0f14]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="text-[#00ffff] uppercase tracking-[0.2em] mb-4 block">
              Gaming
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }}>
              Competitive Achievements
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {gaming.map((item, index) => (
              <motion.div
                key={item.achievement}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="p-8 border-2 border-[#00ffff]/30 bg-gradient-to-br from-[#00ffff]/5 to-transparent text-center"
              >
                <Trophy className="w-12 h-12 text-[#00ffff] mx-auto mb-4" />
                <h3 className="mb-2" style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                  {item.achievement}
                </h3>
                <p className="text-gray-400">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Anime & Novels Section */}
      <section className="py-32 px-8 md:px-16">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="text-[#00ffff] uppercase tracking-[0.2em] mb-4 block">
              Hobbies
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }}>
              Favorite Anime & Novels
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {animeNovels.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedAnime(item.id)}
                className="p-8 border border-[#00ffff]/20 bg-[#0f0f14] hover:border-[#00ffff]/50 transition-all cursor-pointer"
              >
                <BookOpen className="w-12 h-12 text-[#00ffff] mb-4" />
                <h3 className="mb-2" style={{ fontSize: '1.25rem', fontWeight: 600, lineHeight: 1.4 }}>
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4">{item.type}</p>
                <p className="text-[#00ffff] text-sm">Klik untuk lihat daftar →</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-8 md:px-16">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-[#00ffff] uppercase tracking-[0.2em] mb-4 block">
              Get In Touch
            </span>
            <h2
              className="mb-6"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }}
            >
              Mari Berkolaborasi
            </h2>
            <p className="text-gray-400 mb-12 max-w-2xl mx-auto" style={{ fontSize: '1.125rem', lineHeight: 1.8 }}>
              Tertarik untuk bekerja sama atau ingin berdiskusi tentang project?
              Jangan ragu untuk menghubungi saya.
            </p>

            <div className="flex justify-center gap-6 mb-12">
              <motion.a
                href="mailto:rifki@example.com"
                whileHover={{ scale: 1.1 }}
                className="p-4 border border-[#00ffff]/30 hover:border-[#00ffff] hover:text-[#00ffff] transition-all"
              >
                <Mail className="w-6 h-6" />
              </motion.a>
              <motion.a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                className="p-4 border border-[#00ffff]/30 hover:border-[#00ffff] hover:text-[#00ffff] transition-all"
              >
                <Github className="w-6 h-6" />
              </motion.a>
              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                className="p-4 border border-[#00ffff]/30 hover:border-[#00ffff] hover:text-[#00ffff] transition-all"
              >
                <Linkedin className="w-6 h-6" />
              </motion.a>
            </div>

            <a
              href="mailto:rifki@example.com"
              className="inline-block px-10 py-5 bg-[#00ffff] text-black uppercase tracking-wider transition-all hover:bg-[#00ffff]/90 hover:shadow-[0_0_40px_rgba(0,255,255,0.5)]"
              style={{ fontWeight: 600, fontSize: '1.125rem' }}
            >
              Email Saya
            </a>
          </motion.div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedAnime && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAnime(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedAnime(null)}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="bg-[#0f0f14] border-2 border-[#00ffff]/30 max-w-2xl w-full max-h-[80vh] overflow-y-auto p-8 relative"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedAnime(null)}
                  className="absolute top-4 right-4 p-2 hover:bg-[#00ffff]/10 border border-[#00ffff]/20 hover:border-[#00ffff] transition-all"
                >
                  <X className="w-6 h-6 text-[#00ffff]" />
                </button>

                {/* Content */}
                {animeNovels.map((item) => {
                  if (item.id === selectedAnime) {
                    return (
                      <div key={item.id}>
                        <div className="mb-6">
                          <BookOpen className="w-12 h-12 text-[#00ffff] mb-4" />
                          <h2 className="mb-2" style={{ fontSize: '2rem', fontWeight: 700 }}>
                            {item.title}
                          </h2>
                          <p className="text-gray-400">{item.type}</p>
                        </div>

                        <div className="space-y-3">
                          {item.list.map((listItem, index) => (
                            <motion.div
                              key={listItem}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="p-4 border border-[#00ffff]/20 bg-[#0a0a0f] hover:border-[#00ffff]/50 transition-all"
                            >
                              <div className="flex items-start gap-3">
                                <span className="text-[#00ffff] mt-1" style={{ fontWeight: 700 }}>
                                  {index + 1}.
                                </span>
                                <p style={{ lineHeight: 1.6 }}>{listItem}</p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    );
                  }
                  return null;
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="py-8 px-8 md:px-16 border-t border-[#00ffff]/20">
        <div className="max-w-7xl mx-auto text-center text-gray-500">
          <p>© 2026 Rifki Budiyanto. Built with React & Motion.</p>
        </div>
      </footer>
    </div>
  );
}
