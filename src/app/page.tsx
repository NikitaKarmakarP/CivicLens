'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Search, ChevronDown, CheckCircle, ShieldCheck, MapPin, Users, ArrowRight, FileText, Globe, Lock } from 'lucide-react';
import SchemeCard from '@/components/SchemeCard';
import schemesData from '@/data/schemes.json';
import { rankSchemes } from '@/utils/ranking';

export default function Home() {
  // Mock data for trending schemes
  const featuredSchemes = schemesData.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">

      {/* 1. Hero Section - High Impact & Clear Value Prop */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full border border-blue-100 text-blue-700 font-bold text-sm mb-6 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              <span>Trusted by 10M+ Citizens</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-8 tracking-tight">
              Don't Miss Out on <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Government Benefits
              </span>
            </h1>

            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Millions of Indians miss out on schemes they are eligible for simply because they don't know about them.
              <br className="hidden md:block" />
              <span className="font-semibold text-gray-900">CivicLens</span> identifies your eligibility in seconds—securely and privately.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/check-eligibility">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white font-bold rounded-xl shadow-xl shadow-blue-200 hover:shadow-2xl transition-all flex items-center justify-center gap-2 text-lg"
                >
                  Check My Eligibility <ArrowRight size={20} />
                </motion.button>
              </Link>
              <Link href="/schemes">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-8 py-4 bg-white text-gray-700 font-bold rounded-xl border border-gray-200 hover:bg-gray-50 transition-all text-lg"
                >
                  Browse Schemes
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Hero Background Elements */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-blue-50/50 to-white rounded-[100%] blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-50 rounded-full blur-3xl opacity-60" />
          <div className="absolute top-20 right-0 w-96 h-96 bg-indigo-50 rounded-full blur-3xl opacity-60" />
        </div>
      </section>

      {/* 2. Trust Indicators & Stats */}
      <section className="py-12 border-y border-gray-100 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-100/50">
            <StatItem icon={<ShieldCheck className="text-blue-600" size={28} />} value="2,500+" label="Verified Schemes" />
            <StatItem icon={<MapPin className="text-green-600" size={28} />} value="28" label="States Covered" />
            <StatItem icon={<Users className="text-purple-600" size={28} />} value="10M+" label="Citizens Helped" />
            <StatItem icon={<Lock className="text-orange-600" size={28} />} value="100%" label="Private & Secure" />
          </div>
        </div>
      </section>

      {/* 3. How It Works (3 Steps) */}
      <section className="py-24 bg-gray-50/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Finding Benefits is Finally Simple.</h2>
            <p className="text-gray-600 text-lg">No more confusing forms or waiting in lines. We've simplified the process into three easy steps.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StepCard
              number="01"
              icon={<Search className="text-blue-600" size={32} />}
              title="Search or Scan"
              description="Enter basic details like your age, state, and occupation. No login required."
            />
            <StepCard
              number="02"
              icon={<CheckCircle className="text-green-600" size={32} />}
              title="Get Matched"
              description="Our AI instantly ranks schemes you are eligible for, prioritizing the highest benefits."
            />
            <StepCard
              number="03"
              icon={<FileText className="text-purple-600" size={32} />}
              title="Apply Seamlessly"
              description="Get a checklist of documents, deadlines, and direct application links."
            />
          </div>
        </div>
      </section>

      {/* 4. Accessibility & Inclusion (Google Value Alignment) */}
      <section className="py-24 container mx-auto px-4">
        <div className="bg-slate-900 rounded-[2.5rem] p-12 lg:p-20 text-white relative overflow-hidden">
          {/* Decorative Gradients */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/20 rounded-full blur-[100px]" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-blue-300 font-bold text-xs uppercase tracking-wider mb-6">
                <Globe size={14} /> Built for Every Citizen
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">Technology that speaks your language.</h2>
              <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                We believe access to government services is a fundamental right, not a privilege.
                CivicLens is built to work for everyone, everywhere.
              </p>

              <ul className="space-y-4">
                <FeatureItem text="Available in 12+ Regional Languages" />
                <FeatureItem text="Screen Reader Friendly (WCAG 2.1 Compliant)" />
                <FeatureItem text="Offline-First Mode for Rural Areas" />
                <FeatureItem text="Voice-Guided Assistance" />
              </ul>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 relative">
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-yellow-400 rounded-full blur-xl opacity-20 animate-pulse" />
              <div className="space-y-4">
                <div className="flex items-center gap-4 bg-white/10 p-4 rounded-xl">
                  <span className="text-2xl">🇮🇳</span>
                  <div>
                    <div className="font-bold">Multilingual Engine</div>
                    <div className="text-xs text-slate-400">Hindi, Bengali, Tamil, Telugu +8 more</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-white/10 p-4 rounded-xl">
                  <span className="text-2xl">🚀</span>
                  <div>
                    <div className="font-bold">Low Bandwidth Mode</div>
                    <div className="text-xs text-slate-400">Works on 2G/3G networks</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Trending Schemes Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Trending Opportunities</h2>
              <p className="text-gray-500 mt-2">See what others in your area are applying for.</p>
            </div>
            <Link href="/schemes" className="hidden md:flex items-center gap-2 text-blue-600 font-bold hover:translate-x-1 transition-transform">
              View All Schemes <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredSchemes.map((scheme, i) => (
              <div key={scheme.id} className="transform hover:-translate-y-2 transition-transform duration-300">
                <SchemeCard scheme={scheme} featured={i === 0} />
              </div>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link href="/schemes" className="btn btn-primary w-full justify-center">View All Schemes</Link>
          </div>
        </div>
      </section>

      {/* CTA Footer Section */}
      <section className="bg-blue-600 py-16 text-center text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to claim what's yours?</h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Join millions of citizens who have already secured their financial future. It's free, fast, and secure.
          </p>
          <Link href="/check-eligibility">
            <button className="px-10 py-4 bg-white text-blue-700 font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all text-lg">
              Start Free Eligibility Check
            </button>
          </Link>
        </div>
      </section>

    </div>
  );
}

function StatItem({ icon, value, label }: { icon: React.ReactNode, value: string, label: string }) {
  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="mb-3 p-3 bg-gray-50 rounded-2xl group-hover:bg-blue-50 transition-colors">
        {icon}
      </div>
      <div className="text-3xl font-extrabold text-gray-900 mb-1">{value}</div>
      <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">{label}</div>
    </div>
  );
}

function StepCard({ number, icon, title, description }: { number: string, icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden group hover:shadow-lg transition-shadow">
      <div className="absolute top-0 right-0 p-4 text-6xl font-black text-gray-50 opacity-50 select-none group-hover:text-blue-50 transition-colors">
        {number}
      </div>
      <div className="relative z-10">
        <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 text-blue-600">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

function FeatureItem({ text }: { text: string }) {
  return (
    <li className="flex items-center gap-3 text-blue-100">
      <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
        <CheckCircle className="text-blue-400" size={14} />
      </div>
      {text}
    </li>
  );
}
