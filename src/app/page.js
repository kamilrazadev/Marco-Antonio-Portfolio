"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import {
  MessageSquare,
  Users,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
  Mail,
  ChevronRight,
  Globe,
  Award,
  CheckCircle2,
  ExternalLink,
  Briefcase,
  Smartphone,
  Layout,
  BookOpen,
  Palette,
  Phone,
  Zap,
  Target,
  Layers,
  Sparkles,
  Quote,
  Calendar,
  Clock,
  User,
} from "lucide-react";
import { blogs } from "@/data/blogs";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [formStatus, setFormStatus] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const reveals = gsap.utils.toArray(".reveal");
    reveals.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
        },
      );
    });
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus("sending");
    const data = Object.fromEntries(new FormData(e.target));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(data),
      });
      setFormStatus(res.ok ? "success" : "error");
      if (res.ok) e.target.reset();
    } catch {
      setFormStatus("error");
    }
  };

  return (
    <div
      ref={containerRef}
      className="bg-mesh min-h-screen text-slate-900 font-sans selection:bg-primary/20"
    >
      {/* Navigation */}
      <nav className="fixed top-0 inset-x-0 z-50 flex justify-center p-6">
        <div className="glass px-8 py-4 rounded-full flex items-center gap-12 max-w-5xl w-full justify-between border-white/40 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-black text-xl shadow-lg">
              M
            </div>
            <span className="font-black text-xl tracking-tighter">
              Marco Antonio
            </span>
          </div>
          <div className="hidden lg:flex items-center gap-8 font-bold text-slate-500 text-sm uppercase tracking-widest">
            <a href="#about" className="hover:text-primary transition-colors">
              Strategy
            </a>
            <a
              href="#expertise"
              className="hover:text-primary transition-colors"
            >
              Expertise
            </a>
            <a
              href="#projects"
              className="hover:text-primary transition-colors"
            >
              Work
            </a>
            <a href="#blog" className="hover:text-primary transition-colors">
              Insights
            </a>
            <a
              href="#contact"
              className="text-primary underline decoration-2 underline-offset-4"
            >
              Connect
            </a>
          </div>
          <a
            href="#contact"
            className="bg-slate-900 text-white px-6 py-2 rounded-2xl font-bold text-sm shadow-xl hover:scale-105 transition-all"
          >
            Start Project
          </a>
        </div>
      </nav>

      <main className="pt-32 px-6 max-w-7xl mx-auto space-y-20">
        {/* Hero Section */}
        <section className="flex flex-col lg:flex-row items-center gap-16 py-10 reveal">
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-black text-xs tracking-widest uppercase border border-primary/20">
              <Sparkles size={14} /> Global Strategic Lead
            </div>
            <h1 className="text-7xl lg:text-[110px] font-black leading-[0.9] tracking-tighter">
              World Class <br />
              <span className="text-gradient">Digital Vision.</span>
            </h1>
            <p className="text-2xl text-slate-500 max-w-xl font-medium leading-snug">
              6 Years of transforming high-growth ventures through elite App
              Development, Strategic Design, and Publishing.
            </p>
            <div className="pt-4 flex items-center gap-8">
              <button className="bg-primary text-white px-10 py-5 rounded-3xl font-black text-xl shadow-2xl shadow-primary/30 hover:-translate-y-1 transition-all">
                Let's Build the Future
              </button>
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-12 h-12 rounded-full border-4 border-white bg-slate-200 overflow-hidden"
                  >
                    <Image
                      src={`https://i.pravatar.cc/100?img=${i + 10}`}
                      alt="Client"
                      width={48}
                      height={48}
                    />
                  </div>
                ))}
                <div className="w-12 h-12 rounded-full border-4 border-white bg-slate-900 flex items-center justify-center text-white text-[10px] font-bold">
                  +500
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="relative w-full aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl border-8 border-white group">
              <Image
                src="/images/profile.jpeg"
                alt="Marco Antonio"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-1000"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-10 left-10 text-white space-y-2">
                <div className="text-sm font-black uppercase tracking-[0.2em] opacity-80 text-secondary">
                  Expert Presence
                </div>
                <div className="text-4xl font-black italic">
                  Macro-Impact Strategy
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-6 reveal">
          {[
            { label: "Projects Completed", val: "240+", icon: Target },
            { label: "Global Clients", val: "180+", icon: Globe },
            { label: "Design Awards", val: "12", icon: Award },
            { label: "Success Rate", val: "99%", icon: Zap },
          ].map((s, i) => (
            <div
              key={i}
              className="glass p-8 rounded-[2.5rem] border-white text-center space-y-4 shadow-sm hover:shadow-xl transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mx-auto">
                <s.icon size={24} />
              </div>
              <div>
                <div className="text-4xl font-black text-slate-900">
                  {s.val}
                </div>
                <div className="text-xs font-black uppercase tracking-widest text-slate-400 mt-1">
                  {s.label}
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Methodology Section */}
        <section id="about" className="py-10 reveal">
          <div className="grid lg:grid-cols-2 gap-16 items-center bg-slate-900 rounded-[4rem] p-12 lg:p-24 text-white">
            <div className="space-y-8">
              <h2 className="text-5xl font-black italic">
                The Expert Philosophy
              </h2>
              <p className="text-xl opacity-70 leading-relaxed font-medium">
                "Digital success is not about pixels; it's about the invisible
                architecture of trust and efficiency. My methodology blends
                psychological triggers with high-performance engineering to
                create digital assets that don't just exist—they dominate."
              </p>
              <div className="space-y-4">
                {[
                  "User-First Behavioral Architecture",
                  "High-Performance Tech Stack Optimization",
                  "Brand Storytelling through Motion",
                  "Data-Driven Conversion Strategies",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                      <CheckCircle2 size={16} />
                    </div>
                    <span className="font-bold opacity-90">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { title: "Apps", val: "Mobile/Web" },
                { title: "Design", val: "UI/UX/GX" },
                { title: "Growth", val: "Strategy" },
                { title: "Assets", val: "E-books" },
              ].map((c, i) => (
                <div
                  key={i}
                  className="p-8 rounded-3xl bg-white/5 border border-white/10 text-center"
                >
                  <div className="text-primary text-3xl font-black mb-2">
                    {c.val}
                  </div>
                  <div className="text-xs font-black uppercase tracking-widest opacity-40">
                    {c.title}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Expertise Grid */}
        <section id="expertise" className="space-y-12 reveal">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-6xl font-black tracking-tighter italic">
              World-Class <span className="text-gradient">Expertise.</span>
            </h2>
            <p className="text-xl text-slate-500 font-medium">
              Deep domain knowledge across the entire digital spectrum.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Smartphone,
                title: "Mobile Apps",
                desc: "Crafting premium iOS and Android experiences using Flutter and React Native for global scale.",
              },
              {
                icon: Layout,
                title: "Web Ecosystems",
                desc: "Next.js fueled high-performance web applications optimized for Core Web Vitals and SEO.",
              },
              {
                icon: BookOpen,
                title: "E-book Systems",
                desc: "High-end digital publishing, interactive PDFs, and Amazon KDP optimized layouts.",
              },
              {
                icon: Palette,
                title: "Brand Identity",
                desc: "Beyond logos. Creating complete visual languages that command authority and trust.",
              },
              {
                icon: TrendingUp,
                title: "Growth Strategy",
                desc: "Identifying bottlenecks and implementing digital funnels that triple conversion rates.",
              },
              {
                icon: Layers,
                title: "UI/UX Systems",
                desc: "Design systems that scale. Creating consistent, reusable components for large enterprise.",
              },
            ].map((e, i) => (
              <div
                key={i}
                className="glass p-10 rounded-[3rem] hover:-translate-y-2 transition-all group"
              >
                <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-primary mb-8 shadow-inner">
                  <e.icon size={32} />
                </div>
                <h3 className="text-2xl font-black mb-4">{e.title}</h3>
                <p className="text-slate-500 leading-relaxed font-medium">
                  {e.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Project Showcase */}
        <section id="projects" className="py-10 reveal">
          <div className="space-y-12">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6">
              <h2 className="text-6xl font-black italic">Strategic Work</h2>
              <p className="text-lg text-slate-400 font-bold max-w-sm">
                A small selection of projects that redefined their respective
                industries.
              </p>
            </div>
            <div className="grid lg:grid-cols-2 gap-10">
              {[
                {
                  title: "Global Fintech Platform",
                  tag: "App Development",
                  img: "https://images.unsplash.com/photo-1551288049-bbbda5366a7a?q=80&w=2070&auto=format&fit=crop",
                },
                {
                  title: "Luxury E-book Series",
                  tag: "Publishing",
                  img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop",
                },
              ].map((p, i) => (
                <div
                  key={i}
                  className="group relative rounded-[3.5rem] overflow-hidden aspect-video shadow-2xl"
                >
                  <Image
                    src={p.img}
                    alt={p.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent"></div>
                  <div className="absolute bottom-10 left-10 text-white">
                    <span className="text-xs font-black uppercase tracking-widest text-primary mb-2 block">
                      {p.tag}
                    </span>
                    <h3 className="text-4xl font-black">{p.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Section */}
        <section id="blog" className="py-10 reveal">
          <div className="space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-6xl font-black italic">
                Expert <span className="text-gradient">Insights.</span>
              </h2>
              <p className="text-xl text-slate-500 font-medium">
                10 Articles on the future of digital product strategy.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogs.map((b, i) => (
                <Link key={i} href={`/blog/${b.slug}`} className="group">
                  <article className="glass h-full rounded-[2.5rem] overflow-hidden flex flex-col hover:shadow-2xl transition-all border-white/20 hover:border-primary/30">
                    <div className="relative h-60">
                      <Image
                        src={b.image}
                        alt={b.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-primary">
                        {b.category}
                      </div>
                    </div>
                    <div className="p-8 space-y-4 flex-1 flex flex-col">
                      <div className="flex items-center gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        <Clock size={12} /> 5 min read •{" "}
                        <Zap size={12} className="text-primary" /> Elite Insight
                      </div>
                      <h3 className="text-xl font-black leading-tight flex-1 group-hover:text-primary transition-colors">
                        {b.title}
                      </h3>
                      <p className="text-slate-500 text-sm font-medium line-clamp-2">
                        {b.excerpt}
                      </p>
                      <div className="text-primary font-black text-sm flex items-center gap-2">
                        Read Strategic Asset{" "}
                        <ArrowRight
                          size={16}
                          className="group-hover:translate-x-1 transition-transform"
                        />
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-10 reveal">
          <div className="glass rounded-[4rem] p-12 lg:p-24 border-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[150px] -z-10"></div>
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-10">
                <h2 className="text-7xl font-black italic tracking-tighter leading-none">
                  Let's Build <br />
                  Something{" "}
                  <span className="text-primary underline decoration-8 underline-offset-8">
                    Iconic.
                  </span>
                </h2>
                <div className="space-y-6">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-white shadow-xl">
                      <Mail size={28} />
                    </div>
                    <div>
                      <div className="text-xs font-black uppercase tracking-widest text-slate-400">
                        Direct Communication
                      </div>
                      <div className="text-2xl font-black">
                        marco.antonio@devaveglobal.com
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center text-white shadow-xl">
                      <Phone size={28} />
                    </div>
                    <div>
                      <div className="text-xs font-black uppercase tracking-widest text-slate-400">
                        United States Office
                      </div>
                      <div className="text-2xl font-black">(254) 279-8555</div>
                    </div>
                  </div>
                </div>
              </div>
              <form
                onSubmit={handleSubmit}
                className="bg-white/50 backdrop-blur-xl p-10 rounded-[3rem] shadow-sm border border-white space-y-6"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <input
                    name="name"
                    required
                    placeholder="Full Name"
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none font-bold"
                  />
                  <input
                    name="email"
                    required
                    type="email"
                    placeholder="Work Email"
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none font-bold"
                  />
                </div>
                <select
                  name="subject"
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none font-bold appearance-none"
                >
                  <option>Mobile App Project</option>
                  <option>Web Ecosystem Development</option>
                  <option>E-book / Digital Publishing</option>
                  <option>Strategic Consultation</option>
                </select>
                <textarea
                  name="message"
                  required
                  placeholder="Project vision and goals..."
                  rows={4}
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none font-bold"
                ></textarea>
                <button className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-xl hover:bg-primary transition-all flex items-center justify-center gap-3">
                  {formStatus === "sending"
                    ? "Connecting..."
                    : "Secure Consultation"}{" "}
                  <ArrowRight size={24} />
                </button>
                {formStatus === "success" && (
                  <p className="text-center text-green-600 font-black">
                    Strategic Inquiry Received.
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-20 py-16 px-6 border-t border-slate-100 text-center">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white font-black">
              M
            </div>
            <span className="font-black text-2xl tracking-tighter">
              Marco Antonio
            </span>
          </div>
          <p className="text-slate-400 font-bold max-w-lg mx-auto leading-relaxed">
            Senior Strategic Consultant delivering elite digital architecture
            and creative direction for high-stakes ventures.
          </p>
          <div className="flex justify-center gap-12 font-black text-xs uppercase tracking-[0.2em] text-slate-500">
            <a href="#about" className="hover:text-primary">
              Strategy
            </a>
            <a href="#expertise" className="hover:text-primary">
              Expertise
            </a>
            <a href="#blog" className="hover:text-primary">
              Insights
            </a>
            <a href="#contact" className="hover:text-primary">
              Connect
            </a>
          </div>
          <div className="pt-8 text-slate-300 text-[10px] font-black uppercase tracking-[0.3em]">
            © 2026 Marco Antonio. All Rights Reserved. Strategic Excellence
            Guaranteed.
          </div>
        </div>
      </footer>
    </div>
  );
}
