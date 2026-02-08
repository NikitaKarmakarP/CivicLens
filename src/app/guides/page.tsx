'use client';

import { motion } from 'framer-motion';
import {
    Video, Play, Clock, Share2,
    Smartphone, Search, UserCheck,
    ArrowRight, Star, Youtube, Globe, Monitor
} from 'lucide-react';
import Link from 'next/link';

const GUIDES = [
    {
        id: 1,
        title: "Introduction to CivicLens",
        desc: "Learn how to navigate 500+ schemes in under 2 minutes. A complete overview of the platform's core features.",
        duration: "1:45",
        category: "Basics",
        thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
        views: "12k"
    },
    {
        id: 2,
        title: "Applying for Scholarships",
        desc: "Step-by-step guide on documents, income verification, and portal application for student benefits.",
        duration: "4:20",
        category: "Education",
        thumbnail: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800",
        views: "5.4k"
    },
    {
        id: 3,
        title: "Tracking Application Status",
        desc: "How to use our tracker and official portal reference numbers to know exactly where your file is.",
        duration: "2:15",
        category: "Tracking",
        thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
        views: "8.1k"
    }
];

export default function AppWalkthroughsPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-[#121212]">

            {/* --- HERO SECTION --- */}
            <section className="pt-24 pb-16 px-4 border-b border-gray-100 dark:border-gray-800 bg-slate-50 dark:bg-slate-900/10">
                <div className="container mx-auto max-w-6xl">
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="flex-1 text-left">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-bold text-xs uppercase tracking-widest mb-6 border border-blue-200 dark:border-blue-800"
                            >
                                <Video size={14} /> Video Tutorials
                            </motion.div>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-4xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tighter mb-6"
                            >
                                Learn with <span className="text-blue-600 underline underline-offset-8 decoration-blue-200">Video.</span>
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-xl text-gray-600 dark:text-gray-400 font-medium max-w-xl leading-relaxed"
                            >
                                Don't like reading long manuals? We've created short, high-impact video walkthroughs
                                for every major feature and scheme on CivicLens.
                            </motion.p>
                        </div>
                        <div className="hidden lg:flex flex-1 justify-end">
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="relative bg-gray-900 rounded-[48px] p-2 shadow-2xl overflow-hidden border-8 border-gray-800 aspect-video w-full max-w-lg flex items-center justify-center"
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800"
                                    className="absolute inset-0 w-full h-full object-cover opacity-50 blur-sm"
                                    alt="Video Preview"
                                />
                                <div className="z-10 bg-white/10 backdrop-blur-md rounded-full p-6 text-white border border-white/20 hover:scale-110 transition-transform cursor-pointer">
                                    <Play size={48} fill="currentColor" />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- CATEGORIES --- */}
            <section className="py-12 bg-white dark:bg-[#121212] border-b border-gray-100 dark:border-gray-800">
                <div className="container mx-auto px-4 overflow-x-auto">
                    <div className="flex gap-4 min-w-max">
                        {['All Videos', 'Application Help', 'Eligibility', 'Technical Support', 'Developer API'].map((cat, idx) => (
                            <button
                                key={cat}
                                className={`px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest border transition-all ${idx === 0
                                        ? 'bg-blue-600 border-blue-600 text-white shadow-lg'
                                        : 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 text-gray-500 hover:border-blue-500'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- VIDEO GRID --- */}
            <section className="py-24 px-4 bg-gray-50/50 dark:bg-gray-900/30">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {GUIDES.map((guide, idx) => (
                            <motion.div
                                key={guide.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="group cursor-pointer"
                            >
                                <div className="relative rounded-[32px] overflow-hidden aspect-video bg-gray-200 mb-6 shadow-lg group-hover:shadow-2xl transition-all">
                                    <img src={guide.thumbnail} alt={guide.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                                    <div className="absolute top-4 left-4 px-3 py-1 bg-black/50 backdrop-blur-md text-white rounded-lg text-[10px] font-black uppercase tracking-widest">
                                        {guide.category}
                                    </div>
                                    <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/70 backdrop-blur-md text-white rounded-lg text-xs font-bold">
                                        {guide.duration}
                                    </div>
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white border-4 border-white shadow-2xl translate-y-4 group-hover:translate-y-0 transition-transform">
                                            <Play size={24} fill="currentColor" />
                                        </div>
                                    </div>
                                </div>
                                <h3 className="text-xl font-black text-gray-900 dark:text-white mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors">{guide.title}</h3>
                                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">{guide.desc}</p>
                                <div className="flex items-center justify-between text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                    <span className="flex items-center gap-1"><Youtube size={14} className="text-red-600" /> {guide.views} Views</span>
                                    <button className="flex items-center gap-1 hover:text-blue-600 transition-colors"><Share2 size={14} /> Share</button>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* YouTube CTA */}
                    <div className="mt-24 p-12 bg-red-600 rounded-[48px] text-white text-center relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-125 transition-transform duration-1000">
                            <Youtube size={200} />
                        </div>
                        <h3 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">Prefer our YouTube?</h3>
                        <p className="text-red-100 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
                            Subscribe to <span className="font-bold underline">CivicLens Regional</span> for localized guides in your mother tongue.
                        </p>
                        <button className="px-12 py-5 bg-white text-red-600 font-black rounded-2xl hover:bg-red-50 transition-all flex items-center gap-2 mx-auto">
                            <Youtube size={24} /> Subscribe on YouTube
                        </button>
                    </div>
                </div>
            </section>

        </div>
    );
}
