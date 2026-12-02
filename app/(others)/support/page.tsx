"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  PhoneCall,
  Mail,
  Clock,
  Sparkles,
  ShieldCheck,
  HelpCircle,
  ChevronDown,
  MessageCircle,
  HeartHandshake,
  Star,
} from "lucide-react";
import { AstroNavbar } from "../Homepage/navbar";
import { Footer } from "../Homepage/footer";

const FAQS = [
  {
    q: "How can I get assistance with my Puja or Ritual booking?",
    a: "If you have booked an online or offline puja, our pandit coordinator assigns your slot within 1-2 hours. For immediate changes or samagri questions, call us directly at +91 95993 59165 or email Support@astroyavi.com with your booking details.",
  },
  {
    q: "Are my consultation chats and personal details confidential?",
    a: "Yes, 100%. At AstroYavi, your birth details, kundli charts, and discussions with verified astrologers are strictly confidential and encrypted.",
  },
  {
    q: "How do I add funds or check my wallet balance?",
    a: "You can visit your Wallet section from your profile or the top navigation bar to top up securely via UPI, cards, or net banking. Any deducted amount during an interrupted consultation is auto-refunded to your wallet.",
  },
  {
    q: "How soon can I expect an email response?",
    a: "Our customer support team actively monitors Support@astroyavi.com between 9:00 AM and 9:00 PM IST every day, and queries are typically resolved within 2 to 4 business hours.",
  },
];

export default function SupportPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="min-h-screen bg-[#FCFBF4] flex flex-col font-sans text-slate-800 selection:bg-amber-200 selection:text-amber-950">
      <AstroNavbar />

      <div className="w-full flex-1 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Breadcrumb Navigation */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-[#6b4d3c] font-medium">
          <Link href="/" className="hover:text-[#c85a17] transition-colors">
            Home
          </Link>
          <span>›</span>
          <span className="text-[#2d1a0e] font-semibold">Help &amp; Support</span>
        </nav>

        {/* Hero Title Section */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <div className="flex items-center gap-3 text-[#c87638] mb-3">
            <div className="h-[1px] w-12 bg-[#c87638]"></div>
            <span className="text-xs font-bold uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#DA9F1D]" /> 24x7 DEVOTED SUPPORT
            </span>
            <div className="h-[1px] w-12 bg-[#c87638]"></div>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#801c10] tracking-tight mb-4">
            We are Always Here to Illuminate Your Path
          </h1>

          <p className="text-sm sm:text-base text-[#5c4033] max-w-2xl leading-relaxed">
            Have questions about your daily horoscope, kundli report, puja booking, or consultation session? Reach out through any of our channels below.
          </p>
        </div>

        {/* AstroYavi Thought & Heartfelt Message Card */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#fffdf9] via-white to-amber-50/70 border border-[#DA9F1D]/40 p-6 sm:p-10 mb-14 shadow-sm">
          <div className="absolute -right-8 -top-8 w-44 h-44 rounded-full bg-gradient-to-br from-amber-200/20 to-orange-200/20 blur-2xl pointer-events-none" />
          <div className="absolute -left-8 -bottom-8 w-44 h-44 rounded-full bg-gradient-to-tr from-amber-200/20 to-emerald-200/10 blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 sm:gap-8">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#801c10] to-[#59130a] text-amber-200 flex items-center justify-center shrink-0 shadow-md">
              <HeartHandshake className="w-8 h-8 sm:w-10 sm:h-10 text-amber-300" />
            </div>

            <div className="flex-1 text-center md:text-left space-y-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/70 border border-amber-300/60 text-xs font-bold text-[#801c10]">
                <Star className="w-3.5 h-3.5 fill-[#DA9F1D] text-[#DA9F1D]" />
                <span>AstroYavi Thought &amp; Promise</span>
              </div>

              <blockquote className="font-serif text-lg sm:text-xl text-[#2d1a0e] italic font-medium leading-relaxed">
                &ldquo;You are never alone on your cosmic journey. Whether you are facing uncertainty in life, seeking sacred answers, or simply need assistance with our services, the AstroYavi family is dedicated to serving you with honesty, empathy, and divine care.&rdquo;
              </blockquote>

              <p className="text-xs sm:text-sm text-[#8c6d58] font-semibold">
                — With divine blessings &amp; gratitude, <span className="text-[#801c10] font-bold">The AstroYavi Care Team</span>
              </p>
            </div>
          </div>
        </div>

        {/* 3 Core Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Card 1: Phone Support */}
          <div className="bg-white rounded-3xl border border-[#e2cca4] p-7 shadow-xs hover:border-[#DA9F1D] hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-13 h-13 rounded-2xl bg-amber-50 border border-amber-200/70 flex items-center justify-center text-[#DA9F1D] group-hover:scale-110 group-hover:bg-[#DA9F1D] group-hover:text-white transition-all duration-300 shadow-2xs">
                <PhoneCall className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-[#801c10] mb-1">
                  Call &amp; Direct Support
                </h3>
                <p className="text-xs text-[#5c4033] leading-relaxed">
                  Speak directly with our dedicated team for immediate queries or order assistance.
                </p>
              </div>

              <div className="pt-2">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">
                  Helpline Number
                </span>
                <a
                  href="tel:9599359165"
                  className="font-sans text-xl sm:text-2xl font-extrabold text-[#2d1a0e] hover:text-[#801c10] transition-colors tracking-tight block"
                >
                  9599359165
                </a>
                <p className="text-[11px] text-[#8c6d58] mt-1 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#DA9F1D]" /> Mon – Sun: 10:00  – 18:00  IST
                </p>
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-amber-100 flex items-center gap-2.5">
              <a
                href="tel:9599359165"
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#DA9F1D] hover:bg-[#c48e1a] text-white text-xs font-bold text-center transition-colors shadow-2xs cursor-pointer"
              >
                Call Now
              </a>
              <a
                href="https://wa.me/919599359165?text=Hello%20AstroYavi%20Support,%20I%20need%20assistance."
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Card 2: Email Support */}
          <div className="bg-white rounded-3xl border border-[#e2cca4] p-7 shadow-xs hover:border-[#DA9F1D] hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-13 h-13 rounded-2xl bg-amber-50 border border-amber-200/70 flex items-center justify-center text-[#DA9F1D] group-hover:scale-110 group-hover:bg-[#DA9F1D] group-hover:text-white transition-all duration-300 shadow-2xs">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-[#801c10] mb-1">
                  Email Assistance
                </h3>
                <p className="text-xs text-[#5c4033] leading-relaxed">
                  Send us your detailed queries, feedback, payment screenshots, or partnership proposals.
                </p>
              </div>

              <div className="pt-2">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">
                  Official Email Address
                </span>
                <a
                  href="mailto:Support@astroyavi.com"
                  className="font-sans text-lg sm:text-xl font-extrabold text-[#2d1a0e] hover:text-[#801c10] transition-colors break-all block"
                >
                  Support@astroyavi.com
                </a>
                <p className="text-[11px] text-[#8c6d58] mt-1 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Typical turnaround: within 2 to 4 hours
                </p>
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-amber-100">
              <a
                href="mailto:Support@astroyavi.com"
                className="w-full py-2.5 px-4 rounded-xl bg-[#DA9F1D] hover:bg-[#c48e1a] text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-2xs cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Write to Us</span>
              </a>
            </div>
          </div>

          {/* Card 3: Astrologer Consultation */}
          <div className="bg-white rounded-3xl border border-[#e2cca4] p-7 shadow-xs hover:border-[#DA9F1D] hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-13 h-13 rounded-2xl bg-amber-50 border border-amber-200/70 flex items-center justify-center text-[#DA9F1D] group-hover:scale-110 group-hover:bg-[#DA9F1D] group-hover:text-white transition-all duration-300 shadow-2xs">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-[#801c10] mb-1">
                  Expert Astrologer Help
                </h3>
                <p className="text-xs text-[#5c4033] leading-relaxed">
                  Need personalized astrological remedies or a live chat with Vedic experts right now?
                </p>
              </div>

              <div className="pt-2">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">
                  Availability
                </span>
                <span className="font-sans text-lg sm:text-xl font-extrabold text-[#801c10] block">
                  Live 24 Hours / 7 Days
                </span>
                <p className="text-[11px] text-[#8c6d58] mt-1 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#DA9F1D]" /> Verified pandits &amp; Vedic scholars
                </p>
              </div>
            </div>

            <div className="pt-6 mt-4 border-t border-amber-100">
              <Link
                href="/talk-to-astrologer"
                className="w-full py-2.5 px-4 rounded-xl bg-[#801c10] hover:bg-[#68140a] text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-2xs cursor-pointer"
              >
                <span>Talk to Astrologer</span>
                <span>&rarr;</span>
              </Link>
            </div>
          </div>
        </div>

        {/* FAQs Section */}
        <div className="max-w-[900px] mx-auto mb-16">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-[#DA9F1D]/30 text-xs font-bold text-[#801c10] mb-2">
              <HelpCircle className="w-3.5 h-3.5 text-[#DA9F1D]" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2d1a0e]">
              Quick Answers &amp; Help
            </h2>
            <p className="text-xs sm:text-sm text-[#5c4033] mt-1 max-w-lg">
              Find answers to common questions about consultations, bookings, and payments.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-[#e2cca4] bg-white overflow-hidden transition-all shadow-2xs hover:border-[#DA9F1D]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-[#2d1a0e] hover:text-[#801c10] transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#DA9F1D] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#5c4033] leading-relaxed border-t border-amber-50">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Safety Assurance Note */}
          <div className="mt-8 p-5 rounded-2xl bg-amber-50/80 border border-[#DA9F1D]/30 flex items-start gap-3.5 shadow-2xs">
            <ShieldCheck className="w-5 h-5 text-[#DA9F1D] shrink-0 mt-0.5" />
            <div className="text-xs text-[#5c4033] leading-relaxed">
              <span className="font-bold text-[#801c10] block mb-0.5">Secure &amp; Verified Platform</span>
              All payments, consultations, and communications on AstroYavi are protected with bank-grade 256-bit encryption. For any urgent inquiry, you can directly reach us at <a href="tel:9599359165" className="font-bold text-[#801c10] underline">9599359165</a> or <a href="mailto:Support@astroyavi.com" className="font-bold text-[#801c10] underline">Support@astroyavi.com</a>.
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
