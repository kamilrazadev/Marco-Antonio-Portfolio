"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Share2,
  ChevronRight,
  Mail,
  Phone,
} from "lucide-react";
import { blogs } from "@/data/blogs";

export default function BlogDetails() {
  const { slug } = useParams();
  const blog = blogs.find((b) => b.slug === slug);

  useEffect(() => {
    if (blog) {
      gsap.fromTo(
        ".blog-content",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.3 },
      );
    }
  }, [blog]);

  if (!blog) {
    return notFound();
  }

  return (
    <div className="bg-mesh min-h-screen text-slate-900 font-sans selection:bg-primary/20">
      {/* Navigation */}
      <nav className="fixed top-0 inset-x-0 z-50 flex justify-center p-6">
        <div className="glass px-8 py-4 rounded-full flex items-center gap-12 max-w-5xl w-full justify-between border-white/40 shadow-xl">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white transition-transform group-hover:-translate-x-1">
              <ArrowLeft size={18} />
            </div>
            <span className="font-black text-sm uppercase tracking-widest hidden sm:block">
              Back to Strategy
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-black">
              M
            </div>
            <span className="font-black text-lg tracking-tighter">
              Marco Antonio
            </span>
          </div>
          <button className="bg-slate-900 text-white px-5 py-2 rounded-xl font-bold text-xs shadow-lg hover:scale-105 transition-all">
            Share Insights
          </button>
        </div>
      </nav>

      <main className="pt-32 pb-20 px-6 max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-black text-[10px] tracking-[0.2em] uppercase border border-primary/20">
            {blog.category}
          </div>
          <h1 className="text-4xl lg:text-6xl font-black leading-tight tracking-tighter">
            {blog.title}
          </h1>
          <div className="flex items-center justify-center gap-8 text-xs font-black text-slate-400 uppercase tracking-widest">
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-primary" /> 8 Min Read
            </div>
            <div className="flex items-center gap-2">
              <Share2 size={14} className="text-primary" /> Strategic Asset
            </div>
          </div>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative aspect-video rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white"
        >
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            className="object-cover"
            priority
          />
        </motion.div>

        {/* Content */}
        <div
          className="blog-content prose prose-slate prose-lg max-w-none 
          prose-headings:font-black prose-headings:tracking-tighter prose-headings:italic
          prose-p:text-slate-600 prose-p:leading-relaxed prose-p:font-medium
          prose-li:font-medium prose-li:text-slate-600
          prose-strong:text-slate-900 prose-strong:font-black
          prose-h3:text-3xl prose-h3:mt-12 prose-h3:mb-6
          prose-ul:space-y-3 prose-ul:list-none prose-ul:pl-0
          [&_ul_li]:flex [&_ul_li]:gap-4 [&_ul_li]:before:content-['•'] [&_ul_li]:before:text-primary [&_ul_li]:before:font-black
        "
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />

        {/* Expert Call to Action */}
        <section className="mt-20 glass rounded-[3rem] p-10 lg:p-16 border-white shadow-2xl space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] -z-10"></div>
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="w-32 h-32 rounded-3xl overflow-hidden border-4 border-white shadow-xl flex-shrink-0">
              <Image
                src="/images/profile.jpeg"
                alt="Marco Antonio"
                width={128}
                height={128}
                className="object-cover"
              />
            </div>
            <div className="space-y-4 text-center md:text-left">
              <h3 className="text-3xl font-black italic">
                Interested in these insights?
              </h3>
              <p className="text-lg text-slate-500 font-medium">
                Let's apply these strategic frameworks to your next project.
                Marco Antonio is available for high-level digital consultancy.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-2">
                <Link
                  href="/#contact"
                  className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-black flex items-center gap-2 hover:bg-primary transition-all"
                >
                  Book Consultation <ChevronRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Footer Navigation */}
        <div className="pt-12 flex justify-between items-center border-t border-slate-100">
          <Link
            href="/"
            className="text-slate-400 font-black text-sm uppercase tracking-widest hover:text-primary transition-colors flex items-center gap-2"
          >
            <ArrowLeft size={16} /> Home
          </Link>
          <div className="flex gap-6">
            <div className="text-slate-400 font-black text-sm uppercase tracking-widest">
              (254) 279-8555
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
