"use client";

import React, { useState, useEffect } from "react";
import {
  Mail,
  Code,
  ExternalLink,
  Briefcase,
  User,
  Cpu,
  GraduationCap,
  ArrowRight,
  Send,
  CheckCircle2,
  Sparkles,
  Menu,
  X,
  Terminal,
  BookOpen,
  Layers,
  Calendar,
  MapPin,
  Phone,
  Bookmark
} from "lucide-react";

// --- Custom Typewriter Hook for Hero section ---
function useTypewriter(words: string[], speed = 100, delay = 2000) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullWord = words[currentWordIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText((prev) => prev.slice(0, -1));
      }, speed / 2);
    } else {
      timer = setTimeout(() => {
        setCurrentText(fullWord.slice(0, currentText.length + 1));
      }, speed);
    }

    if (!isDeleting && currentText === fullWord) {
      timer = setTimeout(() => setIsDeleting(true), delay);
    }

    if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words, speed, delay]);

  return currentText;
}

export default function Home() {
  // Navigation State
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Typewriter text
  const typedTitle = useTypewriter([
    "Information Systems Student",
    "Web Developer",
    "Business Process Analyst",
    "Tech & AI Enthusiast"
  ]);

  // About Tabs State
  const [activeTab, setActiveTab] = useState("info");

  // Contact Form State
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  // Handle Form Submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setFormStatus("error");
      return;
    }
    setFormStatus("submitting");
    setTimeout(() => {
      setFormStatus("success");
      setFormState({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  // Smooth scroll handler
  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Tracks active section based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "experience", "skills", "projects", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-[#030303] text-gray-100 min-h-screen font-sans selection:bg-purple-500/30 selection:text-purple-200 relative overflow-hidden">

      {/* Dynamic Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none animate-pulse duration-[8000ms]" />
      <div className="absolute bottom-[20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-fuchsia-600/10 blur-[150px] pointer-events-none animate-pulse duration-[10000ms]" />
      <div className="absolute top-[40%] left-[30%] w-[40vw] h-[40vw] rounded-full bg-cyan-600/5 blur-[100px] pointer-events-none" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* --- FLOATING NAVBAR --- */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-6xl backdrop-blur-md bg-black/40 border border-white/10 rounded-full px-6 py-3 flex items-center justify-between transition-all duration-300 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection("home")}>
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-violet-600 to-fuchsia-600 flex items-center justify-center font-bold text-sm tracking-wider text-white shadow-lg shadow-violet-500/20">
            WY
          </div>
          <span className="font-semibold text-lg bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent tracking-tight">
            Yudhis
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-7">
          {[
            { id: "home", label: "Home" },
            { id: "about", label: "About" },
            { id: "experience", label: "Experience" },
            { id: "skills", label: "Skills" },
            { id: "projects", label: "Projects" },
            { id: "contact", label: "Contact" }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`text-xs sm:text-sm font-medium transition-colors relative py-1 hover:text-white ${activeSection === item.id ? "text-violet-400" : "text-gray-400"
                }`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Contact CTA Button */}
        <button
          onClick={() => scrollToSection("contact")}
          className="hidden md:flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full border border-violet-500/30 bg-violet-950/20 text-violet-300 hover:bg-violet-600 hover:text-white hover:border-violet-500 transition-all duration-300 shadow-[0_0_15px_rgba(139,92,246,0.1)] hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:scale-105"
        >
          Hubungi Saya <ArrowRight className="h-3 w-3" />
        </button>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-1 text-gray-400 hover:text-white transition-colors"
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 backdrop-blur-lg flex flex-col justify-center items-center gap-8 lg:hidden">
          {[
            { id: "home", label: "Home" },
            { id: "about", label: "About" },
            { id: "experience", label: "Experience" },
            { id: "skills", label: "Skills" },
            { id: "projects", label: "Projects" },
            { id: "contact", label: "Contact" }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`text-xl font-semibold tracking-wide transition-colors ${activeSection === item.id ? "text-violet-400 font-bold" : "text-gray-300"
                }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => scrollToSection("contact")}
            className="mt-4 px-8 py-3 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold text-sm hover:opacity-90 shadow-lg shadow-violet-500/25 transition-transform active:scale-95"
          >
            Hubungi Saya
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-6 right-6 p-2 rounded-full border border-white/10 text-gray-400 hover:text-white"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
      )}

      {/* --- HERO SECTION --- */}
      <header
        id="home"
        className="relative min-h-screen flex items-center pt-28 lg:pt-0 max-w-6xl mx-auto px-6"
      >
        <div className="grid lg:grid-cols-12 gap-12 items-center w-full">
          {/* Left Column: Intro Info */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6">

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/20 bg-violet-500/5 text-violet-300 text-xs font-semibold w-fit shadow-[0_0_15px_rgba(139,92,246,0.05)]">
              <Sparkles className="h-3 w-3 text-violet-400 animate-pulse" />
              <span>S1 Sistem Informasi Student @ Telkom University</span>
            </div>

            <div className="space-y-3">
              <h2 className="text-gray-400 text-xl font-medium tracking-tight">Halo, Saya</h2>
              <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
                Wildan Yudhistira
              </h1>

              {/* Typewritten Subheading */}
              <div className="h-10 sm:h-12 flex items-center">
                <span className="text-xl sm:text-3xl font-semibold bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                  {typedTitle}
                </span>
                <span className="w-1 h-8 sm:h-9 ml-1 bg-violet-400 animate-ping inline-block" />
              </div>
            </div>

            <p className="text-gray-400 text-sm sm:text-base max-w-xl leading-relaxed">
              Mahasiswa S1 Sistem Informasi yang memiliki minat pada bidang pengembangan web, analisis data, dan proses bisnis. Berpengalaman dalam kegiatan organisasi, kepanitiaan, serta sebagai asisten praktikum Permodelan Proses Bisnis. Aktif mengembangkan project website dan memiliki kemampuan komunikasi, kerja sama tim, serta problem solving yang baik. Memiliki ketertarikan dan antusias dalam mengikuti perkembangan teknologi, termasuk Artificial Intelligence (AI).
            </p>

            {/* Quick Contact Badges */}
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs sm:text-sm text-gray-400 font-mono">
              <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-violet-400" /> Kota Tangerang</span>
              <span className="flex items-center gap-1.5"><Mail className="h-4 w-4 text-violet-400" /> wildanyudhist2005@gmail.com</span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => scrollToSection("projects")}
                className="group flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold text-sm hover:opacity-95 shadow-[0_4px_20px_rgba(139,92,246,0.3)] hover:shadow-[0_4px_30px_rgba(139,92,246,0.5)] transition-all duration-300 hover:scale-105"
              >
                Lihat Proyek Saya
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => scrollToSection("experience")}
                className="px-6 py-3 rounded-full border border-white/10 bg-white/5 text-gray-200 font-semibold text-sm hover:bg-white/10 hover:text-white transition-all duration-300"
              >
                Riwayat Pengalaman
              </button>
            </div>

            {/* Social Buttons */}
            <div className="flex items-center gap-4 pt-4 border-t border-white/5">
              <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Socials:</span>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full border border-white/10 bg-white/5 text-gray-400 hover:text-violet-400 hover:border-violet-500/40 hover:bg-violet-950/20 transition-all duration-300 hover:scale-110 shadow-sm"
                aria-label="GitHub"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full border border-white/10 bg-white/5 text-gray-400 hover:text-violet-400 hover:border-violet-500/40 hover:bg-violet-950/20 transition-all duration-300 hover:scale-110 shadow-sm"
                aria-label="LinkedIn"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
              </a>
              <a
                href="mailto:wildanyudhist2005@gmail.com"
                className="p-2.5 rounded-full border border-white/10 bg-white/5 text-gray-400 hover:text-violet-400 hover:border-violet-500/40 hover:bg-violet-950/20 transition-all duration-300 hover:scale-110 shadow-sm"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Futuristic Visual Graphic */}
          <div className="lg:col-span-5 flex justify-center items-center relative select-none">

            {/* Glowing geometric frame */}
            <div className="w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] rounded-3xl border border-white/10 bg-gradient-to-tr from-white/5 to-white/10 backdrop-blur-md p-1.5 relative flex items-center justify-center shadow-[0_8px_32px_rgba(0,0,0,0.5)] group overflow-hidden">

              <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 to-fuchsia-600/10 opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-violet-500 to-transparent animate-[pan-left_3s_linear_infinite]" />

              {/* Profile Image with modern hover zoom-in */}
              <div className="w-full h-full rounded-2xl overflow-hidden relative z-10">
                <img
                  src="/pp.png"
                  alt="Wildan Yudhistira"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-hover:rotate-1"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />

                <div className="absolute bottom-4 left-4 z-20 space-y-0.5">
                  <p className="text-white font-bold text-lg tracking-tight">Yudhis</p>
                  <p className="text-violet-300 font-mono text-[10px] uppercase tracking-wider">System Operational</p>
                </div>
              </div>



            </div>

          </div>
        </div>
      </header>

      {/* --- ABOUT ME SECTION --- */}
      <section id="about" className="py-24 max-w-6xl mx-auto px-6 relative border-t border-white/5">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-violet-400 font-semibold flex items-center justify-center gap-1">
            <User className="h-3.5 w-3.5" /> Tentang Saya
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Siapa Itu Wildan Yudhistira?
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Mengenal lebih dekat profil akademik, filosofi kerja, dan minat teknologi saya.
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-10 items-stretch">
          {/* Left Side: Short Pitch Card */}
          <div className="md:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-3xl border border-white/10 bg-white/5 relative overflow-hidden shadow-lg">
            <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-6">
              <div className="h-12 w-12 rounded-2xl bg-violet-600/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
                <BookOpen className="h-6 w-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white tracking-tight">Profil Singkat</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Saya adalah mahasiswa S1 Sistem Informasi yang aktif mengembangkan proyek website dan memiliki minat besar pada analisis data, optimalisasi proses bisnis, dan teknologi Artificial Intelligence (AI).
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 grid grid-cols-2 gap-4">
              <div>
                <h4 className="text-xs text-gray-500 uppercase font-semibold">Pendidikan</h4>
                <p className="text-sm font-bold text-violet-300">Telkom University</p>
              </div>
              <div>
                <h4 className="text-xs text-gray-500 uppercase font-semibold">IPK Utama</h4>
                <p className="text-sm font-bold text-violet-300">3.57 / 4.00</p>
              </div>
            </div>
          </div>

          {/* Right Side: Interactive Tabs Detail */}
          <div className="md:col-span-7 flex flex-col rounded-3xl border border-white/10 bg-black/40 overflow-hidden shadow-lg">
            {/* Tab Header Selector */}
            <div className="flex border-b border-white/10 bg-white/5">
              {[
                { id: "info", label: "Profil Detail", icon: User },
                { id: "mission", label: "Minat & Antusiasme", icon: Sparkles },
                { id: "education", label: "Pendidikan Resmi", icon: GraduationCap }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 flex items-center justify-center gap-2 py-4 text-xs sm:text-sm font-semibold transition-all relative ${activeTab === tab.id
                        ? "text-violet-400 bg-white/5 font-bold"
                        : "text-gray-400 hover:text-gray-200 hover:bg-white/5"
                      }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                    {activeTab === tab.id && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-violet-500 to-fuchsia-500" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Tab Content Display */}
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-center">

              {activeTab === "info" && (
                <div className="space-y-4 animate-fadeIn">
                  <h3 className="text-xl font-bold text-white">Informasi Umum</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    Nama lengkap saya adalah <strong className="text-violet-300 font-semibold">Wildan Yudhistira</strong>. Sebagai mahasiswa Sistem Informasi, saya berdedikasi untuk memadukan aspek rekayasa teknologi dengan efisiensi alur bisnis korporat maupun pengabdian lingkungan.
                  </p>
                  <ul className="space-y-2.5 text-sm text-gray-300">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                      <span><strong>Domisili:</strong> Kota Tangerang, Banten</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                      <span><strong>Keahlian Sosial:</strong> Komunikasi, Kerja Sama Tim, Problem Solving</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                      <span><strong>Fokus Karir:</strong> Web Developer / Business Process Analyst</span>
                    </li>
                  </ul>
                </div>
              )}

              {activeTab === "mission" && (
                <div className="space-y-4 animate-fadeIn">
                  <h3 className="text-xl font-bold text-white">Minat Karir & Teknologi</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    Saya memiliki antusiasme yang tinggi dalam mengikuti perkembangan teknologi terkini, terutama pada integrasi **Artificial Intelligence (AI)** dan **otomasi sistem** untuk mendukung efisiensi operasional organisasi.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4 pt-2">
                    <div className="p-3.5 rounded-2xl border border-white/5 bg-white/5">
                      <span className="text-violet-400 text-xs font-bold font-mono">01. ANALISIS BISNIS</span>
                      <p className="text-xs text-gray-400 mt-1 leading-relaxed">Menganalisis alur bisnis dan memetakannya ke dalam solusi perangkat lunak yang sistematis.</p>
                    </div>
                    <div className="p-3.5 rounded-2xl border border-white/5 bg-white/5">
                      <span className="text-violet-400 text-xs font-bold font-mono">02. REKAYASA WEB</span>
                      <p className="text-xs text-gray-400 mt-1 leading-relaxed">Membangun arsitektur website interaktif berbasis kerangka kerja Laravel dan React.</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "education" && (
                <div className="space-y-4 animate-fadeIn">
                  <h3 className="text-xl font-bold text-white">Riwayat Pendidikan</h3>
                  <div className="p-4 rounded-2xl border border-white/10 bg-white/5 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-sm sm:text-base font-bold text-white">S1 Sistem Informasi</h4>
                        <p className="text-xs sm:text-sm text-gray-400">Telkom University</p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full border border-violet-500/20 bg-violet-500/10 text-violet-300 text-xs font-semibold">IPK: 3.57 / 4.00</span>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Mempelajari secara mendalam mengenai pemodelan proses bisnis, basis data relasional, pemrograman web, manajemen infrastruktur, serta analisis data besar.
                    </p>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </section>

      {/* --- EXPERIENCE SECTION --- */}
      <section id="experience" className="py-24 max-w-6xl mx-auto px-6 relative border-t border-white/5 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-950/5 via-transparent to-transparent">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-violet-400 font-semibold flex items-center justify-center gap-1">
            <Briefcase className="h-3.5 w-3.5" /> Riwayat Pengalaman
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Pengalaman & Kepemimpinan
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Perjalanan karir asisten praktikum akademik, kepanitiaan universitas, serta bimbingan orientasi mahasiswa.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="space-y-8 max-w-4xl mx-auto relative border-l border-white/10 pl-6 sm:pl-8 ml-2 sm:ml-6">

          {[
            {
              role: "Asisten Praktikum Permodelan Proses Bisnis",
              org: "Telkom University",
              period: "Akademik",
              color: "bg-violet-500",
              bullets: [
                "Membantu mahasiswa memahami materi praktikum dan pemodelan alur bisnis.",
                "Memberikan penilaian objektif berdasarkan rubrik dan kriteria yang telah ditentukan.",
                "Membantu pengelolaan dan penyusunan materi/course pada Learning Management System (LMS).",
                "Mendampingi jalannya sesi praktikum mingguan serta membantu menyelesaikan kendala teknis mahasiswa."
              ]
            },
            {
              role: "Panitia PKKMB 2025",
              org: "Telkom University",
              period: "Tahun 2025",
              color: "bg-fuchsia-500",
              bullets: [
                "Memastikan ketersediaan seluruh kebutuhan logistik dan perlengkapan operasional kegiatan.",
                "Bertanggung jawab penuh terhadap persediaan konsumsi, air bersih, dan kebutuhan dasar peserta selama acara.",
                "Bekerja sama secara aktif dengan tim panitia lintas divisi untuk memastikan kegiatan berjalan tertib dan lancar."
              ]
            },
            {
              role: "Pendamping Orientasi Jurusan",
              org: "Himpunan Mahasiswa / Jurusan",
              period: "Tahun Orientasi",
              color: "bg-cyan-500",
              bullets: [
                "Membimbing mahasiswa baru selama rangkaian kegiatan orientasi pengenalan jurusan.",
                "Membantu penyampaian informasi penting terkait kultur kegiatan akademik dan lingkungan program studi.",
                "Membangun kedekatan sosial serta komunikasi yang bersahabat dan interaktif antarmahasiswa."
              ]
            }
          ].map((exp, index) => (
            <div key={index} className="relative group">
              {/* Timeline Bullet node */}
              <span className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full ${exp.color} ring-4 ring-black transition-transform group-hover:scale-125 duration-300`} />

              {/* Card Container */}
              <div className="p-6 sm:p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm space-y-4 hover:border-violet-500/30 transition-all duration-300 shadow-md">

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-violet-400 transition-colors">{exp.role}</h3>
                    <p className="text-xs sm:text-sm text-gray-400 font-medium">{exp.org}</p>
                  </div>
                  <span className="flex items-center gap-1 text-[11px] font-semibold px-3 py-1 rounded-full border border-white/10 bg-black/40 text-gray-300 w-fit">
                    <Calendar className="h-3 w-3 text-violet-400" /> {exp.period}
                  </span>
                </div>

                <ul className="space-y-2.5 pt-2">
                  {exp.bullets.map((bullet, bi) => (
                    <li key={bi} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300 leading-relaxed">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-violet-400 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

              </div>
            </div>
          ))}

        </div>
      </section>

      {/* --- SKILLS SECTION --- */}
      <section id="skills" className="py-24 max-w-6xl mx-auto px-6 relative border-t border-white/5">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-violet-400 font-semibold flex items-center justify-center gap-1">
            <Cpu className="h-3.5 w-3.5" /> Keahlian Teknis
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Kompetensi Utama
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Daftar teknologi dan metodologi kerja yang saya kuasai berdasarkan studi Sistem Informasi dan proyek rekayasa web.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              category: "Web & Database Dev",
              icon: Layers,
              color: "text-cyan-400",
              bgColor: "bg-cyan-400/5",
              borderColor: "border-cyan-500/20",
              skills: [
                { name: "Laravel Framework", level: 85 },
                { name: "React.js / Next.js", level: 75 },
                { name: "MySQL / Database Design", level: 85 },
                { name: "JavaScript / ES6+", level: 80 }
              ]
            },
            {
              category: "Business & Infrastructure",
              icon: Code,
              color: "text-violet-400",
              bgColor: "bg-violet-400/5",
              borderColor: "border-violet-500/20",
              skills: [
                { name: "Permodelan Proses Bisnis", level: 90 },
                { name: "Docker Containerization", level: 70 },
                { name: "LMS Management (Moodle)", level: 85 },
                { name: "Analisis Data & Proses", level: 80 }
              ]
            },
            {
              category: "Soft & Professional Skills",
              icon: Terminal,
              color: "text-fuchsia-400",
              bgColor: "bg-fuchsia-400/5",
              borderColor: "border-fuchsia-500/20",
              skills: [
                { name: "Kerja Sama Tim (Teamwork)", level: 95 },
                { name: "Komunikasi Publik", level: 90 },
                { name: "Analisis Problem Solving", level: 90 },
                { name: "Artificial Intelligence (AI)", level: 80 }
              ]
            }
          ].map((cat, i) => {
            const IconComponent = cat.icon;
            return (
              <div
                key={i}
                className={`p-6 sm:p-8 rounded-3xl border ${cat.borderColor} ${cat.bgColor} backdrop-blur-sm space-y-6 shadow-md transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)] group`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-2xl bg-white/5 border border-white/10 ${cat.color}`}>
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white tracking-tight">{cat.category}</h3>
                </div>

                <div className="space-y-4">
                  {cat.skills.map((skill, si) => (
                    <div key={si} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="font-semibold text-gray-300">{skill.name}</span>
                        <span className="font-mono text-gray-400 font-bold">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                        <div
                          className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(139,92,246,0.3)]"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* --- PROJECTS SECTION --- */}
      <section id="projects" className="py-24 max-w-6xl mx-auto px-6 relative border-t border-white/5">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-violet-400 font-semibold flex items-center justify-center gap-1">
            <Briefcase className="h-3.5 w-3.5" /> Proyek Unggulan
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Portofolio Proyek CV
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Proyek website nyata hasil rancangan akademik, eksplorasi individu, dan aktivitas pengabdian masyarakat.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Sistem Food Waste Management",
              desc: "Proyek website pengelolaan sampah makanan (food waste) yang dibangun untuk mendukung inisiatif global SDGs ke-12 (Consumptions & Productions).",
              techs: ["Laravel", "MySQL", "React"],
              link: "#",
              icon: "🍽️"
            },
            {
              title: "Website Food Delivery",
              desc: "Proyek website pemesanan dan pengantaran makanan yang dirancang khusus untuk menguji dan memperdalam kemampuan pemrograman sisi klien dan server.",
              techs: ["JavaScript", "Docker", "MySQL"],
              link: "#",
              icon: "🚚"
            },
            {
              title: "Pengabdian Masyarakat (Biopori)",
              desc: "Pembuatan website edukasi pengelolaan lingkungan sekaligus berpartisipasi aktif dalam kegiatan sosialisasi lubang resapan biopori bersama masyarakat.",
              techs: ["Laravel", "MySQL"],
              link: "#",
              icon: "🌱"
            }
          ].map((project, i) => (
            <div
              key={i}
              className="group rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent overflow-hidden shadow-lg flex flex-col justify-between h-full hover:border-violet-500/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_12px_40px_rgba(0,0,0,0.6)] relative"
            >
              <div className="p-6 space-y-4">
                <div className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl shadow-inner group-hover:scale-110 transition-transform">
                  {project.icon}
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-violet-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {project.desc}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.techs.map((tech, ti) => (
                    <span
                      key={ti}
                      className="px-2.5 py-0.5 rounded-full border border-white/5 bg-white/5 text-gray-400 text-[10px] sm:text-xs font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  className="flex items-center gap-1.5 text-xs font-bold text-violet-400 hover:text-violet-300 transition-colors pt-2 group-hover:translate-x-1 duration-300"
                >
                  <span>Lihat Detail</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="py-24 max-w-6xl mx-auto px-6 relative border-t border-white/5">
        <div className="absolute top-[30%] left-[-15%] w-[40vw] h-[40vw] rounded-full bg-violet-600/5 blur-[120px] pointer-events-none" />

        <div className="grid lg:grid-cols-12 gap-12 items-start">

          {/* Left Column: Brief and contact methods */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs uppercase tracking-widest text-violet-400 font-semibold flex items-center gap-1">
              <Mail className="h-3.5 w-3.5" /> Hubungi Saya
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              Mari Berdiskusi & Berkolaborasi!
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Silakan hubungi saya untuk kolaborasi proyek, peluang karir/magang, asisten akademis, atau diskusi seputar proses bisnis dan pengembangan web. Saya selalu siap berdiskusi!
            </p>

            <div className="space-y-4 pt-4 border-t border-white/5 font-mono text-xs sm:text-sm">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-violet-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-[10px] text-gray-500 uppercase font-semibold">Alamat Email</h4>
                  <a href="mailto:wildanyudhist2005@gmail.com" className="font-semibold text-gray-200 hover:text-violet-400 transition-colors">wildanyudhist2005@gmail.com</a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-violet-400">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-[10px] text-gray-500 uppercase font-semibold">Nomor Telepon / WA</h4>
                  <a href="tel:+6281223233060" className="font-semibold text-gray-200 hover:text-violet-400 transition-colors">+62 812-2323-3060</a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-violet-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-[10px] text-gray-500 uppercase font-semibold">Lokasi Domisili</h4>
                  <p className="font-semibold text-gray-200">Kota Tangerang, Banten, Indonesia</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Responsive Contact Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm shadow-xl relative overflow-hidden">

            {formStatus === "success" ? (
              <div className="py-12 flex flex-col items-center text-center space-y-4 animate-scaleUp">
                <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/10 animate-bounce">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-2xl font-bold text-white">Pesan Terkirim!</h3>
                  <p className="text-sm text-gray-400 max-w-sm">
                    Terima kasih telah menghubungi saya. Pesan Anda telah diterima dengan sukses dan akan segera saya balas.
                  </p>
                </div>
                <button
                  onClick={() => setFormStatus("idle")}
                  className="px-6 py-2.5 rounded-full border border-white/10 bg-white/5 text-gray-200 font-semibold text-xs hover:bg-white/10 hover:text-white transition-all duration-300"
                >
                  Kirim Pesan Baru
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="form-name" className="text-xs font-semibold text-gray-400 uppercase">Nama Lengkap *</label>
                    <input
                      id="form-name"
                      type="text"
                      required
                      placeholder="Masukkan nama Anda"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/10 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors font-sans"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="form-email" className="text-xs font-semibold text-gray-400 uppercase">Alamat Email *</label>
                    <input
                      id="form-email"
                      type="email"
                      required
                      placeholder="email@anda.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/10 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors font-sans"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="form-subject" className="text-xs font-semibold text-gray-400 uppercase">Subjek Diskusi</label>
                  <input
                    id="form-subject"
                    type="text"
                    placeholder="Contoh: Kolaborasi Projek, Magang, dll."
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/10 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="form-message" className="text-xs font-semibold text-gray-400 uppercase">Pesan Anda *</label>
                  <textarea
                    id="form-message"
                    required
                    rows={4}
                    placeholder="Tulis pesan lengkap Anda di sini..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-black/40 border border-white/10 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors font-sans resize-none"
                  />
                </div>

                {formStatus === "error" && (
                  <p className="text-xs font-semibold text-rose-400 bg-rose-500/10 border border-rose-500/20 px-4 py-2.5 rounded-xl">
                    Mohon isi kolom yang wajib (*) di atas terlebih dahulu.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={formStatus === "submitting"}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold text-sm hover:opacity-95 shadow-md shadow-violet-500/20 hover:scale-[1.01] active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none"
                >
                  {formStatus === "submitting" ? (
                    <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Kirim Pesan Sekarang</span>
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            )}

          </div>

        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="border-t border-white/5 py-12 bg-black/60 relative overflow-hidden select-none">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-violet-600 to-fuchsia-600 flex items-center justify-center font-bold text-sm text-white">
              WY
            </div>
            <span className="font-semibold text-base text-white tracking-tight">
              Yudhis<span className="text-violet-500 font-bold">.</span>dev
            </span>
          </div>

          <p className="text-xs text-gray-500 font-mono tracking-tight text-center md:text-left">
            &copy; {new Date().getFullYear()} Wildan Yudhistira. All rights reserved. Built with ❤️, Next.js 16 & Tailwind CSS v4.
          </p>

          <div className="flex items-center gap-6">
            <button
              onClick={() => scrollToSection("home")}
              className="text-xs font-semibold text-gray-400 hover:text-white transition-colors"
            >
              Kembali ke Atas
            </button>
          </div>
        </div>
      </footer>

    </div>
  );
}