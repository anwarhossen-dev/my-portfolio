import { useEffect, useRef, lazy, Suspense } from 'react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../constants';
import { scrollToElement } from '../utils';
import { trackEvent } from '../utils/analytics';
import { Typewriter } from 'react-simple-typewriter';
import { motion } from 'framer-motion';
import { FaReact, FaGithub, FaLinkedinIn, FaWhatsapp, FaVideo, FaRocket, FaFileAlt } from 'react-icons/fa';
import { SiNodedotjs } from 'react-icons/si';
import { MdEmail } from 'react-icons/md';

const GithubStatus = lazy(() => import('./GithubStatus'));

export const HeroSection = ({ onOpenBooking }) => {
  const handleContactClick = (e) => {
    e.preventDefault();
    scrollToElement('contact', 100);
  };

  const handleScrollDown = (e) => {
    e.preventDefault();
    scrollToElement('about', 100);
  };

  const nameParts = PERSONAL_INFO.name.split(' ');
  const firstName = nameParts[0];

  return (
    <section className="relative pt-24 lg:pt-28 pb-10 lg:pb-12 flex flex-col items-center justify-center px-6 lg:px-16 gap-8 max-w-7xl mx-auto w-full overflow-hidden">
      {/* Background Decorative Auras */}
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-64 h-64 bg-secondary/10 rounded-full blur-2xl pointer-events-none" />

      {/* Main Hero Container */}
      <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
        {/* 1. Content Section (Left) */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 w-full text-left space-y-6 order-2 lg:order-1 relative z-10 lg:pt-2"
        >
          <div className="flex flex-wrap items-center gap-4"> 
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary-dark dark:text-primary border border-primary/20 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-[10px] font-black uppercase tracking-widest">Available for Projects</span> 
            </div>
            <Suspense fallback={null}>
              <GithubStatus username="anwarhossen-dev" />
            </Suspense>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1]">
              <span className="block text-slate-900 dark:text-white">
                Hi, I'm <span className="text-primary">{PERSONAL_INFO.name}</span>
              </span>
            </h1>

            <div className="flex items-center gap-3 text-lg sm:text-xl lg:text-2xl font-bold text-slate-600 dark:text-slate-400 pt-2">
              <div className="h-[2px] w-10 bg-primary/40" />
              <span className="text-primary font-mono">&lt;</span>
              <Typewriter
                words={[
                  "Forward-Deployed Engineer",
                  "Full-Stack Developer",
                  "ASP.NET Core & C# Engineer",
                  "React & Next.js Specialist"
                ]}
                loop={0}
                cursor
                cursorStyle="_"
                typeSpeed={60}
                deleteSpeed={40}
                delaySpeed={1800}
              />
              <span className="text-primary font-mono">/&gt;</span>
            </div>
          </div>

          <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed max-w-xl">
            <span className="text-slate-900 dark:text-white font-black underline decoration-primary/30">Forward-Deployed Engineer &amp; Full-Stack Developer</span> specializing in ASP.NET Core, C#, React, Next.js, Node.js, SQL Server &amp; PostgreSQL — focused on end-to-end implementation and client delivery.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap items-center gap-3 pt-2 w-full">
            <motion.a
              href={`${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent("Hi Anwar, I visited your portfolio and would like to discuss a project.")}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('hero_whatsapp_click', { location: 'hero_primary_cta' })}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 text-white text-sm font-black shadow-lg shadow-emerald-500/25 transition-all"
            >
              <FaWhatsapp className="text-lg text-white" />
              <span>Chat on WhatsApp</span>
            </motion.a>

            <motion.button
              onClick={handleContactClick}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-black shadow-xl transition-all"
            >
              <span>Start a Project</span>
              <FaRocket className="text-sm" />
            </motion.button>

            <motion.button
              onClick={onOpenBooking}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl border-2 border-cyan-500/40 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 text-sm font-black hover:bg-cyan-500/20 transition-all"
            >
              <FaVideo className="text-sm" />
              <span>Book a Call</span>
            </motion.button>

            <motion.a
              href="/Anwar_Hossen_Resume.pdf"
              download="Anwar_Hossen_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('resume_download', { location: 'hero' })}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-black hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
            >
              <FaFileAlt className="text-sm" />
              <span>Get Resume</span>
            </motion.a>
          </div>

          {/* Social Icons Bar */}
          <div className="flex items-center gap-3 pt-2">
            <motion.a 
              href={SOCIAL_LINKS.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="GitHub Profile"
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className="w-11 h-11 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 shadow-sm transition-all"
            >
              <FaGithub className="text-xl" />
            </motion.a>
            <motion.a 
              href={SOCIAL_LINKS.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="LinkedIn Profile"
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className="w-11 h-11 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 shadow-sm transition-all"
            >
              <FaLinkedinIn className="text-xl" />
            </motion.a>
            <motion.a 
              href={SOCIAL_LINKS.whatsapp} 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="WhatsApp Contact"
              onClick={() => trackEvent('hero_whatsapp_click', { location: 'hero_social_bar' })}
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className="w-11 h-11 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-green-400 hover:border-green-400/50 shadow-sm transition-all"
            >
              <FaWhatsapp className="text-xl" />
            </motion.a>
            <motion.a 
              href={SOCIAL_LINKS.email} 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="Email Address"
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className="w-11 h-11 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-red-400 hover:border-red-400/50 shadow-sm transition-all"
            >
              <MdEmail className="text-xl" />
            </motion.a>
          </div>
        </motion.div>

        {/* 2. Profile Section (Right) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex-1 w-full flex justify-center items-center relative order-1 lg:order-2"
        >
          <div className="relative w-[250px] h-[250px] xs:w-[290px] xs:h-[290px] sm:w-[420px] sm:h-[420px] perspective-1000">
            {/* Animated Background Shapes */}
            <motion.div
              animate={{ rotate: 360, scale: [1, 1.1, 1] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-[2px] border-dashed border-primary/30 rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] pointer-events-none floating-shape"
            />

            {/* Image Container with 3D Interaction */}
            <motion.div 
              className="relative z-10 w-full h-full p-6 sm:p-10 transition-transform duration-500 hover:scale-[1.02]"
            >
              <div className="relative w-full h-full rounded-[3rem] overflow-hidden group shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-2 border-white/20 dark:border-slate-800">
                <img
                  className="w-full h-full object-cover object-[center_35%] grayscale-[10%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                  alt={`MD. Anwar Hossen - Full Stack Developer Profile Picture`}
                  src={PERSONAL_INFO.anwarImage || PERSONAL_INFO.profileImage}
                  width="420"
                  height="420"
                  loading="eager"
                  fetchpriority="high"
                  decoding="async"
                  onError={(e) => { e.target.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'; }}
                />
                {/* Glossy Reflection Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-transparent to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />

                {/* Smart Badge on Image */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 z-20 hidden sm:block">
                  <div className="flex items-center justify-between text-white">
                    <div>
                      <p className="font-black text-lg">{PERSONAL_INFO.experience}</p>
                      <p className="text-[8px] font-bold uppercase tracking-widest opacity-70">Experience</p>
                    </div>
                    <div className="h-8 w-[1px] bg-white/20" />
                    <div>
                      <p className="font-black text-lg">15+</p>
                      <p className="text-[8px] font-bold uppercase tracking-widest opacity-70">Projects</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating Orbiting Icons */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 shadow-2xl flex items-center justify-center border border-slate-200 dark:border-slate-700 z-30"
            >
              <FaReact className="text-primary text-3xl" />
            </motion.div>
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-1/2 -left-8 w-14 h-14 rounded-2xl bg-white dark:bg-slate-800 shadow-2xl flex items-center justify-center border border-slate-200 dark:border-slate-700 z-30"
            >
              <SiNodedotjs className="text-[#339933] text-2xl" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Discover */}
      <div className="mt-6 lg:mt-8 hidden lg:flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity cursor-pointer" onClick={handleScrollDown}>
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Scroll Down</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-5 h-8 rounded-full border-2 border-slate-400 flex justify-center p-1">
          <div className="w-1 h-1 bg-primary rounded-full" />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;