'use client';

import { motion } from 'framer-motion';
import {
    BookOpen, Book, Newspaper, Video,
    ArrowRight, Clock, User, Tag,
    ChevronRight, Bookmark, Share2, Filter
} from 'lucide-react';
import Link from 'next/link';

const BLOG_POSTS = [
    {
        id: 1,
        title: "Everything you need to know about PM-Kisan 2026 Updates",
        excerpt: "The Ministry of Agriculture has released new guidelines for eligibility and mandatory document updates. Read our simplified breakdown.",
        image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000",
        author: "Adv. Amit Verma",
        date: "Feb 05, 2026",
        readTime: "8 min read",
        category: "Agriculture"
    },
    {
        id: 2,
        title: "Top 5 Education Scholarships for STEM Students this Year",
        excerpt: "Find out which scholarships offer the most coverage for engineering and medical degrees in the coming academic session.",
        image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1000",
        author: "Meera Das",
        date: "Feb 02, 2026",
        readTime: "5 min read",
        category: "Education"
    },
    {
        id: 3,
        title: "Navigating the New Digital Personal Data Privacy Bill",
        excerpt: "How the latest data protection law affects your interaction with government portals and digital identity documents.",
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1000",
        author: "CivicLens Tech Team",
        date: "Jan 28, 2026",
        readTime: "12 min read",
        category: "Policy"
    }
];

export default function BlogPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-[#121212]">

            {/* --- HERO SECTION --- */}
            <section className="pt-24 pb-16 px-4">
                <div className="container mx-auto max-w-6xl">
                    <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16">
                        <div className="max-w-2xl text-left">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-widest mb-6"
                            >
                                <BookOpen size={14} /> Knowledge Hub
                            </motion.div>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-4xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tighter mb-6"
                            >
                                In-depth <span className="text-blue-600">Guides</span> & <span className="italic">Civic</span> Insights
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed"
                            >
                                From breaking down complex policies to step-by-step application tutorials, we help you master your civic rights.
                            </motion.p>
                        </div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700"
                        >
                            <Filter size={18} className="text-gray-400 ml-2" />
                            <select className="bg-transparent text-sm font-bold text-gray-700 dark:text-gray-300 outline-none pr-4 py-2 border-r border-gray-200 dark:border-gray-700 mr-2 cursor-pointer">
                                <option>All Categories</option>
                                <option>Agriculture</option>
                                <option>Education</option>
                                <option>Policy</option>
                                <option>Tech</option>
                            </select>
                            <button className="px-6 py-2 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all text-sm">
                                Apply Filter
                            </button>
                        </motion.div>
                    </div>

                    {/* --- FEATURED POST --- */}
                    <Link href={`/blog/${BLOG_POSTS[0].id}`} className="group block mb-20">
                        <div className="relative h-[60vh] rounded-[48px] overflow-hidden">
                            <img
                                src={BLOG_POSTS[0].image}
                                alt={BLOG_POSTS[0].title}
                                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent" />
                            <div className="absolute bottom-0 left-0 p-8 md:p-16 max-w-3xl">
                                <div className="flex gap-4 mb-6">
                                    <span className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-lg uppercase tracking-widest">{BLOG_POSTS[0].category}</span>
                                    <span className="flex items-center gap-1.5 text-blue-200 text-xs font-bold uppercase tracking-widest">
                                        <Clock size={14} /> {BLOG_POSTS[0].readTime}
                                    </span>
                                </div>
                                <h2 className="text-3xl md:text-5xl font-black text-white mb-6 group-hover:text-blue-400 transition-colors tracking-tight">
                                    {BLOG_POSTS[0].title}
                                </h2>
                                <p className="text-gray-300 text-lg leading-relaxed mb-8 opacity-80 group-hover:opacity-100 transition-opacity">
                                    {BLOG_POSTS[0].excerpt}
                                </p>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-black text-xs">
                                        AV
                                    </div>
                                    <div className="text-left">
                                        <div className="text-sm font-bold text-white leading-none">{BLOG_POSTS[0].author}</div>
                                        <div className="text-xs text-blue-400 font-bold uppercase tracking-tighter mt-1">Lead Analyst</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Link>

                    {/* --- POST GRID --- */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                        {BLOG_POSTS.slice(1).map((post) => (
                            <div key={post.id} className="group cursor-pointer">
                                <div className="relative aspect-[4/3] rounded-[32px] overflow-hidden mb-6 border border-gray-100 dark:border-gray-800">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
                                    />
                                    <div className="absolute top-4 left-4">
                                        <span className="px-3 py-1 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md text-gray-900 dark:text-white text-[10px] font-black rounded-lg uppercase tracking-widest shadow-lg">
                                            {post.category}
                                        </span>
                                    </div>
                                    <div className="absolute bottom-4 right-4 flex gap-2">
                                        <button className="p-2 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white rounded-lg transition-all">
                                            <Bookmark size={18} />
                                        </button>
                                        <button className="p-2 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white rounded-lg transition-all">
                                            <Share2 size={18} />
                                        </button>
                                    </div>
                                </div>
                                <div className="space-y-4 px-2">
                                    <div className="flex items-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                        <span className="flex items-center gap-1"><User size={12} /> {post.author}</span>
                                        <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
                                    </div>
                                    <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight leading-tight group-hover:text-blue-600 transition-colors">
                                        {post.title}
                                    </h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">
                                        {post.excerpt}
                                    </p>
                                    <button className="flex items-center gap-2 font-bold text-blue-600 group-hover:gap-4 transition-all pt-2">
                                        Read Full Guide <ChevronRight size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}

                        {/* Video Guide Card */}
                        <div className="bg-blue-600 rounded-[32px] p-8 text-white relative overflow-hidden group border border-blue-500 shadow-2xl shadow-blue-500/20">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
                            <Video className="mb-6 opacity-80 group-hover:scale-110 transition-transform" size={40} />
                            <h3 className="text-2xl font-black mb-4 tracking-tight">Need a Video Tutorial?</h3>
                            <p className="text-blue-100 text-sm mb-8 leading-relaxed opacity-80">
                                Sometimes reading isn't enough. Our visual library contains 50+ animated guides for every major scheme.
                            </p>
                            <button className="w-full py-4 bg-white text-blue-600 font-bold rounded-2xl hover:bg-blue-50 transition-all flex items-center justify-center gap-2">
                                Explore Video Library <ChevronRight size={18} />
                            </button>
                        </div>
                    </div>

                    {/* --- NEWSLETTER/CTA --- */}
                    <div className="bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-[48px] p-12 text-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-100/20 via-transparent to-transparent pointer-events-none" />
                        <h2 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white mb-6 tracking-tighter">Stay updated on new <span className="text-blue-600 underline decoration-blue-200 underline-offset-8">Schemes</span></h2>
                        <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto mb-10 text-lg leading-relaxed">
                            Join 5,000+ citizens who receive our weekly "Civic Pulse" newsletter. No spam, just eligibility alerts.
                        </p>
                        <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                className="flex-1 px-8 py-4 bg-white dark:bg-gray-800 rounded-2xl outline-none focus:ring-2 ring-blue-500/20 text-gray-900 dark:text-white font-medium border border-gray-100 dark:border-gray-700 shadow-sm transition-all"
                            />
                            <button className="px-10 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 shadow-xl shadow-blue-500/20 transition-all">
                                Subscribe
                            </button>
                        </form>
                    </div>

                </div>
            </section>

        </div>
    );
}
