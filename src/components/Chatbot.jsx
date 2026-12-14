import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PERSONAL_INFO, SKILLS, PROJECTS, EXPERIENCE, SOCIAL_LINKS, EDUCATION, CERTIFICATES } from '../constants';
import TypewriterText from './TypewriterText.jsx';
import { scrollToElement } from '../utils';
import { trackEvent } from '../utils/analytics';
import Magnetic from './Magnetic.jsx';

const INITIAL_MESSAGE = {
  text: `Hi! I'm ${PERSONAL_INFO.name}'s Portfolio Assistant. I can help you explore his projects, technical skills, services, experience, and direct contact options (WhatsApp: ${PERSONAL_INFO.phone}). How can I help you today?`,
  type: 'bot',
  id: 1,
  animated: false
};

const renderFormattedText = (text) => {
  const tokenRegex = /(https?:\/\/[^\s]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|\/Anwar_Hossen_Resume\.pdf)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (/^https?:\/\//.test(part)) {
      const isWaForward = part.startsWith('https://wa.me/') && part.includes('?text=');
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-purple-600 dark:text-purple-400 underline hover:text-purple-500 font-semibold break-all"
        >
          {isWaForward ? 'Open WhatsApp with this message ↗' : part}
        </a>
      );
    }
    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(part)) {
      return (
        <a
          key={idx}
          href={`mailto:${part}`}
          className="text-purple-600 dark:text-purple-400 underline hover:text-purple-500 font-semibold break-all"
        >
          {part}
        </a>
      );
    }
    if (part === '/Anwar_Hossen_Resume.pdf') {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-purple-600 dark:text-purple-400 underline hover:text-purple-500 font-semibold"
        >
          Download Resume (PDF) ↗
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [showGreeting, setShowGreeting] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);

  const [isTyping, setIsTyping] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const scrollRef = useRef(null);
  const scrollContentRef = useRef(null);
  const inputRef = useRef(null);
  const timeoutsRef = useRef([]);

  useEffect(() => {
    // Show proactive greeting after 3 seconds
    const timer = setTimeout(() => {
      if (!isOpen) setShowGreeting(true);
    }, 3000);

    // Hide greeting after 13 seconds
    const hideTimer = setTimeout(() => {
      setShowGreeting(false);
    }, 13000);

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, [isOpen]);

  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      const focusTimer = setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
      return () => clearTimeout(focusTimer);
    }
  }, [isOpen]);

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isAnalyzing, isOpen, scrollToBottom]);

  useEffect(() => {
    const contentEl = scrollContentRef.current;
    if (!contentEl || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => {
      scrollToBottom();
    });
    observer.observe(contentEl);
    return () => observer.disconnect();
  }, [isOpen, scrollToBottom]);

  const quickReplies = [
    { label: '📱 WhatsApp', value: 'whatsapp' },
    { label: '📞 Phone & Contact', value: 'contact' },
    { label: '🚀 Top Products', value: 'projects' },
    { label: '💼 Current Work', value: 'job' },
    { label: '🤖 Tech Skills', value: 'ai_skills' }
  ];

  const markMessageAnimated = useCallback((id) => {
    setMessages(prev => prev.map(m => (m.id === id ? { ...m, animated: false } : m)));
  }, []);

  const processInput = (input) => {
    const text = input.toLowerCase().trim();
    let response = "";
    let action = null;

    // 1. Action & Navigation Queries
    if (text.includes('scroll') || text.includes('go to') || text.includes('show me') || text.includes('নিয়ে যাও') || text.includes('দেখাও')) {
      if (text.includes('contact') || text.includes('যোগাযোগ')) {
        response = "I'm scrolling to Anwar's contact section for you. One moment...";
        action = () => scrollToElement('contact');
      } else if (text.includes('project') || text.includes('product') || text.includes('প্রজেক্ট') || text.includes('প্রোডাক্ট')) {
        response = "Navigating to Anwar's project showcase gallery.";
        action = () => scrollToElement('projects');
      } else if (text.includes('skill') || text.includes('স্কিল')) {
        response = "Scrolling to Anwar's skills matrix.";
        action = () => scrollToElement('skills');
      } else if (text.includes('about') || text.includes('আমার সম্পর্কে') || text.includes('সম্পর্কে')) {
        response = "Navigating to Anwar's profile section.";
        action = () => scrollToElement('about');
      } else if (text.includes('certificate') || text.includes('সার্টিফিকেট')) {
        response = "Scrolling to Anwar's certificates section.";
        action = () => scrollToElement('certificates');
      } else if (text.includes('experience') || text.includes('অভিজ্ঞতা')) {
        response = "Scrolling to Anwar's experience section.";
        action = () => scrollToElement('experience');
      } else if (text.includes('education') || text.includes('শিক্ষা')) {
        response = "Scrolling to Anwar's education section.";
        action = () => scrollToElement('education');
      }
    }

    // 2. Comprehensive Knowledge Base Responses
    if (!response) {
      // WhatsApp Specific Query
      if (text.includes('whatsapp') || text.includes('হোয়াটসঅ্যাপ') || text.includes('ওয়াটসঅ্যাপ') || text.includes('wa.me') || text.includes('ওয়াতসাপ')) {
        response = `📱 MD. Anwar Hossen's WhatsApp Number: ${PERSONAL_INFO.phone}\nDirect WhatsApp Link: ${SOCIAL_LINKS.whatsapp}\n\nYou can send him a direct message on WhatsApp anytime for project discussions or hiring!`;
      }
      // Phone & General Contact Details
      else if (text.includes('phone') || text.includes('number') || text.includes('contact') || text.includes('ফোন') || text.includes('নম্বর') || text.includes('মোবাইল') || text.includes('কল') || text.includes('যোগাযোগ') || text.includes('ঠিকানা') || text.includes('email') || text.includes('ইমেইল')) {
        response = `📞 MD. Anwar Hossen's Contact Details:\n• Phone & WhatsApp: ${PERSONAL_INFO.phone}\n• Direct Email: ${PERSONAL_INFO.email}\n• Location: ${PERSONAL_INFO.location}\n• GitHub: ${SOCIAL_LINKS.github}\n• LinkedIn: ${SOCIAL_LINKS.linkedin}\n\nScrolling to the contact section if you'd like to send a message!`;
        action = () => scrollToElement('contact');
      }
      // Resume / CV
      else if (/\b(resume|cv)\b/i.test(text) || text.includes('সিভি') || text.includes('রিজিউমি')) {
        response = `📄 You can view or download ${PERSONAL_INFO.name}'s latest Resume here:\n/Anwar_Hossen_Resume.pdf`;
      }
      // GitHub / LinkedIn / Social Links
      else if (/\b(github|linkedin|facebook|social)\b/i.test(text)) {
        response = `🔗 Connect with ${PERSONAL_INFO.name}:\n• GitHub: ${SOCIAL_LINKS.github}\n• LinkedIn: ${SOCIAL_LINKS.linkedin}\n• Facebook: ${SOCIAL_LINKS.facebook}`;
      }
      // Current Activity / Work Experience (checked before Projects so "কাজ করতেছি" matches here)
      else if (text.includes('doing') || text.includes('currently') || /\b(job|work|experience|company)\b/i.test(text) || text.includes('কাজ করতেছি') || text.includes('কাজ করেন') || text.includes('বর্তমানে') || text.includes('কোথায় কাজ') || text.includes('অভিজ্ঞতা') || text.includes('চাকরি')) {
        const currentJob = EXPERIENCE[0];
        response = `💼 Currently, MD. Anwar Hossen is working as a ${currentJob.title} at ${currentJob.company} (${currentJob.period}). He develops enterprise web applications with ASP.NET Core, C#, MS SQL Server, and MERN stack technologies. He has ${PERSONAL_INFO.experience} of software engineering experience.`;
      }
      // Products & Projects Showcase
      else if (text.includes('project') || text.includes('product') || text.includes('প্রজেক্ট') || text.includes('প্রোডাক্ট') || text.includes('portfolio') || text.includes('অ্যাপ') || /\bapp\b/i.test(text) || text.includes('কি কি বানিয়েছেন') || text.includes('কাজ')) {
        const projectList = PROJECTS.map((p, idx) => `${idx + 1}. ${p.title} (${p.category}) - ${p.shortDescription}`).join('\n\n');
        response = `🚀 MD. Anwar Hossen's Featured Products & Projects:\n\n${projectList}\n\nScrolling to the projects section so you can view live demos!`;
        action = () => scrollToElement('projects');
      }
      // Education
      else if (text.includes('education') || text.includes('degree') || text.includes('diploma') || text.includes('study') || text.includes('পড়াশোনা') || text.includes('পড়াশোনা') || text.includes('শিক্ষা')) {
        const eduList = EDUCATION.map(e => `• ${e.degree} - ${e.institution} (${e.year})`).join('\n');
        response = `🎓 Education & Training:\n${eduList}`;
      }
      // Certifications
      else if (text.includes('certificate') || text.includes('certification') || text.includes('সার্টিফিকেট') || text.includes('সনদ')) {
        const certList = CERTIFICATES.map(c => `• ${c.title} (${c.issuer})`).join('\n');
        response = `📜 MD. Anwar Hossen's Official Certifications:\n${certList}`;
      }
      // Skills & AI Expertise
      else if (text.includes('skill') || text.includes('tech') || text.includes('stack') || text.includes('দক্ষতা') || text.includes('টেকনোলজি') || text.includes('claude') || text.includes('gemini')) {
        const fe = SKILLS.frontend.map(s => s.name).join(', ');
        const be = SKILLS.backend.map(s => s.name).join(', ');
        const db = SKILLS.database.map(s => s.name).join(', ');
        const ai = SKILLS.ai.slice(0, 5).map(s => s.name).join(', ');
        response = `⚡ Technical Expertise:\n• Frontend: ${fe}\n• Backend: ${be}\n• Databases: ${db}\n• AI Workflows: ${ai}`;
      }
      // Services & Hiring
      else if (/\b(service|services|hire|freelance|available|build|website|api|price|cost|quote)\b/i.test(text) || text.includes('সার্ভিস') || text.includes('কাজ করাতে') || text.includes('ফ্রিল্যান্স')) {
        response = `🛠️ ${PERSONAL_INFO.name} offers Full-Stack Web Development (React, Next.js, Node.js, ASP.NET Core, MS SQL Server & MongoDB) and AI Integrations.\n\nWant to discuss your project? Message directly on WhatsApp (${PERSONAL_INFO.phone}) or use the Contact form below.`;
        action = () => scrollToElement('contact');
      }
      // Who is Anwar / About Anwar (specific phrases so "কেমন" or unrelated questions don't falsely match)
      else if (/\b(who is|about anwar|tell me about|who are you)\b/i.test(text) || text.includes('আনোয়ার সম্পর্কে') || text.includes('পরিচয়') || text.includes('তুমি কে') || text.includes('আপনি কে') || text === 'who' || text === 'about') {
        response = `👨‍💻 ${PERSONAL_INFO.name} is a ${PERSONAL_INFO.title} based in ${PERSONAL_INFO.location} with ${PERSONAL_INFO.experience} of hands-on experience. He builds high-performance web products with ASP.NET Core, MERN stack, Next.js, and AI integrations.`;
      }
      // Greetings & Friendly Intro (word-boundary safe so "this" does not match "hi")
      else if (/\b(hello|hi|hey|assalamu|salam|how are you|help)\b/i.test(text) || text.includes('হ্যালো') || text.includes('হাই') || text.includes('সালাম') || text.includes('কেমন আছ') || text.includes('সাহায্য')) {
        response = `Hello! 👋 I am ${PERSONAL_INFO.name}'s Portfolio Assistant. Ask me about his projects, skills, experience, resume, services, or WhatsApp (${PERSONAL_INFO.phone}). How can I help you today?`;
      }
      // General Fallback with direct forward link so unanswered questions reach Anwar
      else {
        const waForwardUrl = `${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(`Hi Anwar, I asked your portfolio assistant: "${input}"`)}`;
        response = `I don't have an exact answer for "${input}" right now, but I can forward it directly to ${PERSONAL_INFO.name}!\n\n• 💬 ${waForwardUrl}\n• 📧 Email: ${PERSONAL_INFO.email}\n\nOr ask me about Projects, Skills, Experience, Education, Resume, or Contact info.`;
      }
    }

    return { response, action };
  };

  const handleSend = (text) => {
    if (!text.trim() || isTyping) return;

    trackEvent('chatbot_message_sent', { query_length: text.trim().length });
    const userMsg = { text: text.trim(), type: 'user', id: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    const t1 = setTimeout(() => {
      setIsAnalyzing(true);
      const t2 = setTimeout(() => {
        setIsAnalyzing(false);
        const { response, action } = processInput(text);

        setMessages(prev => [...prev, {
          text: response,
          type: 'bot',
          id: Date.now() + 1,
          animated: true
        }]);

        setIsTyping(false);
        if (action) {
          const t3 = setTimeout(action, 1000);
          timeoutsRef.current.push(t3);
        }
      }, 650);
      timeoutsRef.current.push(t2);
    }, 350);
    timeoutsRef.current.push(t1);
  };

  const handleReset = () => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    setIsTyping(false);
    setIsAnalyzing(false);
    setMessages([INITIAL_MESSAGE]);
  };

  return (
    <div className="fixed bottom-5 right-24 z-[60]">
      <AnimatePresence>
        {/* Proactive Greeting Bubble */}
        {showGreeting && !isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.8 }}
            className="hidden lg:block absolute bottom-20 right-0 bg-white dark:bg-slate-800 p-4 rounded-2xl rounded-br-none shadow-2xl border border-purple-500/20 min-w-[220px]"
          >
            <button
              onClick={() => setShowGreeting(false)}
              aria-label="Close greeting"
              className="absolute -top-2 -right-2 w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-[10px] shadow-lg"
            >
              <span className="material-icons-outlined text-[12px]">close</span>
            </button>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-600">
                <span className="material-icons-outlined text-sm">auto_awesome</span>
              </div>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Anwar&apos;s Assistant is online. How can I help?
              </p>
            </div>
          </motion.div>
        )}

        {/* Smart Hover Tooltip */}
        {isHovered && !isOpen && !showGreeting && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="hidden sm:block absolute bottom-20 right-0 bg-purple-900 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap shadow-xl border border-white/10"
          >
            Ask Portfolio Assistant
          </motion.div>
        )}

        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 left-4 right-4 sm:left-auto sm:right-24 sm:w-96 bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[calc(100dvh-7rem)] sm:max-h-[600px] z-[60]"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-700 to-indigo-800 p-4 sm:p-5 text-white flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center border border-white/30">
                  <span className="material-icons-outlined text-white">psychology</span>
                </div>
                <div>
                  <h3 className="font-black text-xs uppercase tracking-widest">Portfolio Assistant</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                    <span className="text-[10px] font-bold opacity-80 tracking-tighter">Instant Answers &amp; Direct Contact</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={handleReset}
                  aria-label="Reset chat"
                  title="Reset chat"
                  className="hover:bg-white/10 p-2 rounded-xl transition-colors"
                >
                  <span className="material-icons-outlined text-lg">refresh</span>
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  className="hover:bg-white/10 p-2 rounded-xl transition-colors"
                >
                  <span className="material-icons-outlined">close</span>
                </button>
              </div>
            </div>

            {/* Chat Content */}
            <div
              ref={scrollRef}
              className="flex-1 min-h-0 p-4 sm:p-6 overflow-y-auto scroll-smooth bg-slate-50/50 dark:bg-slate-950/50"
            >
              <div ref={scrollContentRef} className="space-y-4">
                {messages.map((msg) => (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={msg.id}
                    className={`flex ${msg.type === 'bot' ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`max-w-[85%] p-4 rounded-2xl text-sm font-medium shadow-sm whitespace-pre-wrap break-words leading-relaxed ${
                        msg.type === 'bot'
                          ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-100 dark:border-slate-700'
                          : 'bg-purple-600 text-white rounded-tr-none'
                      }`}
                    >
                      {msg.type === 'bot' ? (
                        msg.animated ? (
                          <TypewriterText
                            text={msg.text}
                            speed={8}
                            showCursor={false}
                            onComplete={() => markMessageAnimated(msg.id)}
                          />
                        ) : (
                          renderFormattedText(msg.text)
                        )
                      ) : (
                        msg.text
                      )}
                    </div>
                  </motion.div>
                ))}

                {isAnalyzing && (
                  <div className="flex justify-start">
                    <div className="text-[10px] font-mono text-purple-600 flex items-center gap-2 bg-purple-500/5 px-3 py-1 rounded-full border border-purple-500/10">
                      <span className="animate-spin material-icons-outlined text-[12px]">auto_awesome</span>
                      <span>Thinking...</span>
                    </div>
                  </div>
                )}

                {isTyping && !isAnalyzing && (
                  <div className="flex justify-start">
                    <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl rounded-tl-none border border-slate-100 dark:border-slate-700 flex gap-1">
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce"></span>
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Input & Quick Replies */}
            <div className="p-4 sm:p-5 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shrink-0">
              {/* Quick Replies */}
              <div className="flex flex-wrap gap-2 mb-3 sm:mb-4">
                {quickReplies.map((reply) => (
                  <button
                    key={reply.value}
                    disabled={isTyping}
                    onClick={() => handleSend(reply.label)}
                    className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-purple-600 hover:text-white disabled:opacity-50 disabled:pointer-events-none rounded-full text-[10px] font-black uppercase tracking-wider transition-all duration-300"
                  >
                    {reply.label}
                  </button>
                ))}
              </div>

              {/* Text Input */}
              <div className="relative flex items-center">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend(inputValue)}
                  placeholder="Ask me anything..."
                  className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-2xl px-5 py-3 pr-12 text-sm focus:ring-2 focus:ring-purple-500 transition-all dark:text-white"
                />
                <button
                  onClick={() => handleSend(inputValue)}
                  disabled={!inputValue.trim() || isTyping}
                  aria-label="Send message"
                  className="absolute right-2 p-2 text-purple-600 hover:bg-purple-500/10 disabled:opacity-40 disabled:pointer-events-none rounded-xl transition-all"
                >
                  <span className="material-icons-outlined">send</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Button */}
      <Magnetic strength={0.3}>
        <motion.button
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            const nextOpen = !isOpen;
            if (nextOpen) trackEvent('chatbot_open');
            setIsOpen(nextOpen);
            setShowGreeting(false);
          }}
          aria-label={isOpen ? 'Close chat assistant' : 'Open chat assistant'}
          className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center shadow-2xl transition-all duration-500 relative overflow-hidden ${
            isOpen 
              ? 'bg-purple-900 rotate-90' 
              : 'bg-purple-600'
          }`}
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.span
                key="close"
                initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                className="material-icons-outlined text-white text-3xl absolute"
              >
                close
              </motion.span>
            ) : showGreeting ? (
              <motion.span
                key="wave"
                initial={{ opacity: 0, y: 10, scale: 0.5 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.5 }}
                className="material-icons-outlined text-white text-3xl absolute"
              >
                waving_hand
              </motion.span>
            ) : isHovered ? (
              <motion.span
                key="brain"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className="material-icons-outlined text-white text-3xl absolute"
              >
                psychology
              </motion.span>
            ) : (
              <motion.span
                key="default"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className="material-icons-outlined text-white text-3xl absolute"
              >
                auto_awesome
              </motion.span>
            )}
          </AnimatePresence>

          {/* Background Neural Pulse Effect */}
          {!isOpen && (
            <motion.div
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0, 0.3],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-white/20 rounded-full"
            />
          )}

          {!isOpen && (
            <div className="absolute -top-1 -right-1 flex h-4 w-4 z-10">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-purple-500 border-2 border-white dark:border-slate-900"></span>
            </div>
          )}
        </motion.button>
      </Magnetic>
    </div>
  );
};

export default Chatbot;