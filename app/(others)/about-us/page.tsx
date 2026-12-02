"use client";

import React from "react";
import Link from "next/link";
import { Compass, Flame, HeartHandshake, Sparkles } from "lucide-react";
import { AstroNavbar } from "../Homepage/navbar";
import { Footer } from "../Homepage/footer";

export default function AboutUsPage() {
  return (
    <main className="min-h-screen bg-[#FCFBF4] flex flex-col font-sans text-slate-800 selection:bg-amber-200 selection:text-amber-950">
      {/* Top Navbar */}
      <AstroNavbar />

      <div className="w-full flex-1 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        {/* Breadcrumb Navigation */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-[#6b4d3c] font-medium">
          <Link href="/" className="hover:text-[#c85a17] transition-colors">
            Home
          </Link>
          <span>›</span>
          <span className="text-[#2d1a0e] font-semibold">About Us</span>
        </nav>

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <div className="flex items-center gap-3 text-[#c87638] mb-3">
            <div className="h-[1px] w-12 sm:w-16 bg-gradient-to-r from-transparent to-[#c87638]"></div>
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest">
              <span>◆</span>
              <span className="text-sm">❁</span>
              <span>VEDIC HERITAGE &amp; DEVOTION</span>
              <span className="text-sm">❁</span>
              <span>◆</span>
            </div>
            <div className="h-[1px] w-12 sm:w-16 bg-gradient-to-l from-transparent to-[#c87638]"></div>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#801c10] tracking-tight mb-4">
            About AstroYavi
          </h1>
        </div>

        {/* Hero Introduction Card */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#fffdf9] via-white to-amber-50/70 border border-[#DA9F1D]/40 p-8 sm:p-12 lg:p-14 mb-12 sm:mb-16 shadow-sm">
          <div className="absolute -right-10 -top-10 w-52 h-52 rounded-full bg-gradient-to-br from-amber-200/20 to-orange-200/20 blur-3xl pointer-events-none" />
          <div className="absolute -left-10 -bottom-10 w-52 h-52 rounded-full bg-gradient-to-tr from-amber-200/20 to-emerald-200/15 blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/70 border border-amber-300/70 text-xs font-bold text-[#801c10] shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 fill-[#DA9F1D] text-[#DA9F1D]" />
              <span>TIMELINES OF SACRED WISDOM</span>
            </div>

            <p className="font-serif text-xl sm:text-2xl lg:text-[26px] text-[#2b1810] leading-relaxed sm:leading-loose font-medium">
              AstroYavi brings the wisdom of Vedic astrology to your phone. You can talk to trusted astrologers, book sessions at a time that suits you, have puja&apos;s performed by experienced Pandits, and find genuine Rudraksha, mala&apos;s and spiritual products, all in one place.
            </p>
          </div>
        </div>

        {/* 3 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {/* Card 1: Our Mission */}
          <div className="bg-white rounded-3xl border border-[#e2cca4] p-8 sm:p-9 shadow-xs hover:border-[#DA9F1D] hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-[#DA9F1D] group-hover:scale-110 group-hover:bg-[#DA9F1D] group-hover:text-white transition-all duration-300 shadow-2xs">
                <Compass className="w-7 h-7" />
              </div>

              <div className="space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#801c10]">
                  Our Mission
                </h2>
                <div className="h-[2px] w-12 bg-[#DA9F1D]/60 rounded-full"></div>
              </div>

              <p className="text-sm sm:text-base text-[#3f2c22] leading-relaxed">
                To take the timeless knowledge of Vedic astrology to people around the world, and help them face life’s questions about career, relationships, health and peace of mind with clarity and confidence.
              </p>
            </div>
          </div>

          {/* Card 2: Our Heritage */}
          <div className="bg-white rounded-3xl border border-[#e2cca4] p-8 sm:p-9 shadow-xs hover:border-[#DA9F1D] hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-[#DA9F1D] group-hover:scale-110 group-hover:bg-[#DA9F1D] group-hover:text-white transition-all duration-300 shadow-2xs">
                <Flame className="w-7 h-7" />
              </div>

              <div className="space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#801c10]">
                  Our Heritage
                </h2>
                <div className="h-[2px] w-12 bg-[#DA9F1D]/60 rounded-full"></div>
              </div>

              <p className="text-sm sm:text-base text-[#3f2c22] leading-relaxed">
                AstroYavi grew out of a lifelong devotion. Our founder has studied astrology deeply and lives by its principles every day. That personal practice, not just business, is at the heart of everything we offer: guidance that is sincere, rooted in tradition, and given with care.
              </p>
            </div>
          </div>

          {/* Card 3: Our Story */}
          <div className="bg-white rounded-3xl border border-[#e2cca4] p-8 sm:p-9 shadow-xs hover:border-[#DA9F1D] hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-[#DA9F1D] group-hover:scale-110 group-hover:bg-[#DA9F1D] group-hover:text-white transition-all duration-300 shadow-2xs">
                <HeartHandshake className="w-7 h-7" />
              </div>

              <div className="space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#801c10]">
                  Our Story
                </h2>
                <div className="h-[2px] w-12 bg-[#DA9F1D]/60 rounded-full"></div>
              </div>

              <p className="text-sm sm:text-base text-[#3f2c22] leading-relaxed">
                With the blessings of our Guruji and the elders of our family, AstroYavi began with one simple wish: to make genuine astrological guidance easy to reach for everyone, wherever they are. What started as a personal passion has grown into a platform for consultations, booked sessions, online pujas and sacred products. We carry this tradition forward with humility, and with gratitude to those who guided us.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
