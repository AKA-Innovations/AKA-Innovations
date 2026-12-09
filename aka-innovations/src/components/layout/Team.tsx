"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Linkedin } from "lucide-react";

interface TeamProps {
  teamMembers?: any[];
}

export function Team({ teamMembers: rawMembers }: TeamProps) {
  const displayMembers = (rawMembers && rawMembers.length > 0)
    ? rawMembers.map((m, idx) => ({
        id: m.id || idx,
        name: m.fullName || m.name,
        role: m.role,
        credibility: m.bio || m.shortDescription || "",
        linkedin: m.linkedinUrl || m.linkedin || "#",
      }))
    : [];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  // Auto-swipe every 10 seconds
  useEffect(() => {
    if (displayMembers.length <= 1) return;
    const timer = setInterval(() => {
      paginate(1);
    }, 10000);

    return () => clearInterval(timer);
  }, [currentIndex, displayMembers.length]);

  if (displayMembers.length === 0) {
    return null;
  }

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prev) => prev + newDirection);
  };

  const getWrappedIndex = (index: number) => {
    return ((index % displayMembers.length) + displayMembers.length) % displayMembers.length;
  };

  const goToSlide = (index: number) => {
    const currentWrapped = getWrappedIndex(currentIndex);
    let diff = index - currentWrapped;

    if (diff > displayMembers.length / 2) diff -= displayMembers.length;
    else if (diff < -displayMembers.length / 2) diff += displayMembers.length;

    if (diff === 0) return;

    setDirection(diff > 0 ? 1 : -1);
    setCurrentIndex(currentIndex + diff);
  };

  const activeMember = displayMembers[getWrappedIndex(currentIndex)];

  return (
    <section id="team" className="relative min-h-0 md:min-h-[70vh] w-full flex flex-col items-center justify-center py-12 md:py-24 px-3 sm:px-4 overflow-hidden">
      {/* Small Team Disclaimer — hidden on mobile to keep scroll compact */}
      <div className="hidden md:block mb-16 text-center max-w-2xl mx-auto bg-blue-50/50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 p-6 rounded-2xl backdrop-blur-sm">
        <p className="text-gray-800 dark:text-gray-200 font-medium text-lg leading-relaxed">
          &ldquo;We are a focused engineering team that works directly with founders and decision-makers — no handoffs, no middle layers.&rdquo;
        </p>
      </div>

      <div className="text-center mb-6 md:mb-8">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2 md:mb-4">
          Who We Are
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-sm md:text-lg">
          Meet the engineers building your product.
        </p>
      </div>

      {/* Description Card */}
      <div className="relative w-full max-w-3xl mb-10 md:mb-16 h-[320px] md:h-[320px]">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl dark:shadow-2xl border border-gray-100 dark:border-white/10 p-8 md:p-10 absolute top-0 left-0 w-full flex flex-col items-center text-center"
          >
            <div className="mb-4">
              <h3 className="text-gray-900 dark:text-white font-bold text-2xl mb-1">
                {activeMember.name}
              </h3>
              <p className="text-blue-600 font-medium text-sm mb-4 uppercase tracking-wide">
                {activeMember.role}
              </p>
            </div>

            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 max-w-2xl">
              {activeMember.credibility}
            </p>

            {/* Social Icons */}
            {activeMember.linkedin && activeMember.linkedin !== "#" && (
              <div className="flex justify-center space-x-4 mt-auto">
                <a
                  href={activeMember.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-[#0077b5] dark:hover:text-[#00a0dc] transition-colors text-sm font-medium"
                >
                  <Linkedin className="w-5 h-5" />
                  <span>Connect on LinkedIn</span>
                </a>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots Navigation */}
      {displayMembers.length > 1 && (
        <div className="flex space-x-3">
          {displayMembers.map((member, index) => (
            <button
              key={member.id}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === getWrappedIndex(currentIndex)
                  ? "w-8 bg-gray-800 dark:bg-gray-200"
                  : "w-2 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600"
              }`}
              aria-label={`Go to ${member.name}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
