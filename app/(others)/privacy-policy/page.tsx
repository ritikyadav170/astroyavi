"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, ShieldCheck, AlertCircle, RefreshCw, Lock } from "lucide-react";
import { AstroNavbar } from "../Homepage/navbar";
import { Footer } from "../Homepage/footer";
import { getPrivacyPolicy, PrivacyPolicyItem } from "./privacyApi";

export default function PrivacyPolicyPage() {
  const [policy, setPolicy] = useState<PrivacyPolicyItem | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPolicy = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getPrivacyPolicy("user");
      setPolicy(data);
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          "Unable to load Privacy Policy at this moment. Please check your internet connection."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPolicy();
  }, []);

  const formattedDate = policy?.updatedAt || policy?.createdAt
    ? new Date(policy.updatedAt || policy.createdAt!).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  return (
    <main className="min-h-screen bg-[#FCFBF4] flex flex-col font-sans text-slate-800 selection:bg-amber-200 selection:text-amber-950">
      <AstroNavbar />

      <div className="w-full flex-1 max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Breadcrumb Navigation */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-[#6b4d3c] font-medium">
          <Link href="/" className="hover:text-[#c85a17] transition-colors">
            Home
          </Link>
          <span>›</span>
          <span className="text-[#2d1a0e] font-semibold">Privacy Policy</span>
        </nav>

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="flex items-center gap-3 text-[#c87638] mb-3">
            <div className="h-[1px] w-12 bg-[#c87638]"></div>
            <span className="text-xs font-bold uppercase tracking-widest flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#DA9F1D]" /> DATA PRIVACY &amp; SECURITY
            </span>
            <div className="h-[1px] w-12 bg-[#c87638]"></div>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#801c10] tracking-tight mb-3">
            Privacy Policy
          </h1>

          <p className="text-sm sm:text-base text-[#5c4033] max-w-2xl leading-relaxed">
            Learn how AstroYavi collects, uses, and safeguards your personal information with utmost security and confidentiality.
          </p>

          {formattedDate && (
            <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50/80 border border-[#DA9F1D]/40 text-xs text-[#801c10] font-medium shadow-2xs">
              <ShieldCheck className="w-4 h-4 text-[#DA9F1D]" />
              <span>Last Updated: {formattedDate}</span>
            </div>
          )}
        </div>

        {/* Content Box */}
        {loading ? (
          <div className="bg-white rounded-3xl border border-[#e2cca4] p-12 sm:p-20 shadow-xs flex flex-col items-center justify-center gap-4 text-center">
            <Loader2 className="w-10 h-10 animate-spin text-[#DA9F1D]" />
            <p className="text-sm font-semibold text-[#5c4033]">
              Loading Privacy Policy...
            </p>
          </div>
        ) : error ? (
          <div className="bg-white rounded-3xl border border-red-200 p-8 sm:p-12 shadow-xs flex flex-col items-center justify-center gap-4 text-center">
            <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center">
              <AlertCircle className="w-6 h-6" />
            </div>
            <p className="text-sm text-red-700 max-w-md">{error}</p>
            <button
              type="button"
              onClick={fetchPolicy}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#DA9F1D] hover:bg-[#c48e1a] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Try Again</span>
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-[#e2cca4] p-6 sm:p-10 lg:p-12 shadow-xs">
            <div
              className="privacy-content prose prose-amber max-w-none text-[#2d1a0e] leading-relaxed text-sm sm:text-base
                [&_h1]:font-serif [&_h1]:text-2xl sm:[&_h1]:text-3xl [&_h1]:font-bold [&_h1]:text-[#801c10] [&_h1]:mb-4
                [&_h2]:font-serif [&_h2]:text-xl sm:[&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-[#801c10] [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:border-b [&_h2]:border-amber-100 [&_h2]:pb-2
                [&_h3]:font-serif [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-[#801c10] [&_h3]:mt-6 [&_h3]:mb-2
                [&_p]:mb-4 [&_p]:text-[#3f2c22] [&_p]:leading-7
                [&_strong]:text-[#801c10] [&_strong]:font-bold
                [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ul]:space-y-2
                [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-4 [&_ol]:space-y-2
                [&_li]:text-[#3f2c22]
                [&_table]:w-full [&_table]:border-collapse [&_table]:my-6 [&_table]:text-xs sm:[&_table]:text-sm
                [&_th]:bg-amber-50 [&_th]:border [&_th]:border-[#e2cca4] [&_th]:p-3 [&_th]:text-left [&_th]:font-bold [&_th]:text-[#801c10]
                [&_td]:border [&_td]:border-[#e2cca4] [&_td]:p-3 [&_td]:text-[#3f2c22]
                [&_a]:text-[#c85a17] [&_a]:underline hover:[&_a]:text-[#801c10]"
              dangerouslySetInnerHTML={{
                __html: policy?.privacyPolicy || "<p>No privacy policy found.</p>",
              }}
            />
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
