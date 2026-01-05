"use client";

import HeadphoneScroll from "@/components/HeadphoneScroll";
import EchoLogo from "@/components/EchoLogo";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Animation Transforms
  // We want the logo to act as a fixed header
  // Text sections fade in/out as we scroll

  // Section 1: Intro Text (0-20%)
  const s1Opacity = useTransform(scrollYProgress, [0.05, 0.15, 0.25], [0, 1, 0]);
  const s1Y = useTransform(scrollYProgress, [0.05, 0.15, 0.25], [50, 0, -50]);

  // Section 2: Middle (40-60%)
  const s2Opacity = useTransform(scrollYProgress, [0.4, 0.5, 0.6], [0, 1, 0]);
  const s2Y = useTransform(scrollYProgress, [0.4, 0.5, 0.6], [50, 0, -50]);

  // Section 3: End (80-100%)
  const s3Opacity = useTransform(scrollYProgress, [0.8, 0.9], [0, 1]);
  const s3Scale = useTransform(scrollYProgress, [0.8, 0.9], [0.95, 1]);

  return (
    <main ref={containerRef} className="relative bg-black min-h-screen text-white font-sans selection:bg-white/30">

      {/* Fixed Header */}
      <nav className="fixed top-0 left-0 w-full p-8 z-50 mix-blend-difference">
        <EchoLogo />
      </nav>

      {/* The Scrollable Canvas Container */}
      <HeadphoneScroll />

      {/* Scroll-linked Content Overlay */}
      <div className="fixed inset-0 pointer-events-none z-10 flex flex-col justify-center items-center w-full h-full">

        {/* 1. Initial State - Clean, just headphones.
            User starts scrolling...
        */}

        {/* 2. First Text Reveal */}
        <motion.div
          style={{ opacity: s1Opacity, y: s1Y }}
          className="absolute max-w-2xl text-center"
        >
          <h2 className="text-4xl md:text-7xl font-light tracking-tight mb-6">
            Deconstruct<br /><span className="font-bold">Perfection</span>
          </h2>
          <p className="text-zinc-500 text-lg md:text-xl uppercase tracking-widest">
            See what lies beneath
          </p>
        </motion.div>

        {/* 3. Second Text Reveal */}
        <motion.div
          style={{ opacity: s2Opacity, y: s2Y }}
          className="absolute w-full px-12 md:px-32 flex justify-between items-end"
        >
          <div className="text-left">
            <div className="text-5xl font-bold mb-2">50mm</div>
            <div className="text-zinc-500 uppercase tracking-wider">Titanium Drivers</div>
          </div>
          <div className="text-right">
            <div className="text-5xl font-bold mb-2">0.02%</div>
            <div className="text-zinc-500 uppercase tracking-wider">Distortion</div>
          </div>
        </motion.div>

        {/* 4. Final CTA */}
        <motion.div
          style={{ opacity: s3Opacity, scale: s3Scale }}
          className="absolute text-center pointer-events-auto"
        >
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter mb-8 leading-none">
            ECHO
          </h1>
          <button className="px-12 py-5 bg-white text-black text-xl font-bold rounded-full hover:scale-105 transition-transform duration-300">
            Pre-order Now
          </button>
        </motion.div>

      </div>
    </main>
  );
}
