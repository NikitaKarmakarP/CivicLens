'use client';

import { motion } from 'framer-motion';
import {
    Heart, Users, Code, PenTool, Globe,
    Shield, ArrowRight, CheckCircle, Github,
    MessageSquare, Zap, Star, Award
} from 'lucide-react';
import Link from 'next/link';

export default function VolunteerPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-[#121212]">

            {/* --- HERO SECTION --- */}
            <section className="relative min-h-[85vh] flex items-center justify-center pt-20 px-4">
                {/* Background Decor */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-blue-100/50 dark:bg-blue-900/10 rounded-full blur-[120px]" />
                    <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-purple-100/50 dark:bg-purple-900/10 rounded-full blur-[120px]" />
                </div>

                <div className="container mx-auto max-w-5xl text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-widest mb-8 border border-blue-100 dark:border-blue-800"
                    >
                        <Heart size={14} className="animate-pulse" /> Citizens for Citizens
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white mb-8 tracking-tighter"
                    >
                        Build the <span className="text-blue-600">Future</span> of <br />
                        <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent underline decoration-blue-200 decoration-8 underline-offset-8">Open Governance.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-2xl text-gray-500 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed mb-12"
                    >
                        CivicLens is a non-profit mission. We need developers, data entry experts,
                        and translators to ensure every citizen can access their rights.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-wrap items-center justify-center gap-4"
                    >
                        <button className="px-10 py-5 bg-blue-600 text-white font-black rounded-[24px] shadow-2xl shadow-blue-500/20 hover:bg-blue-700 hover:-translate-y-1 transition-all">
                            Join the Movement
                        </button>
                        <button className="px-10 py-5 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-black rounded-[24px] hover:bg-gray-200 dark:hover:bg-gray-700 transition-all flex items-center gap-2">
                            <Github size={20} /> Star on GitHub
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* --- VOLUNTEER ROLES --- */}
            <section className="py-32 px-4 border-y border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/30">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white mb-6">How you can contribute</h2>
                        <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <RoleCard
                            icon={<Code size={32} />}
                            title="Tech & Development"
                            desc="Help us scale our scraping algorithms, improve AI matching, or enhance the mobile experience for low-bandwidth users."
                            tags={["React", "Python", "Open Data"]}
                        />
                        <RoleCard
                            icon={<Zap size={32} />}
                            title="Data Sovereignty"
                            desc="Manually verify scheme details from Gazette notifications to ensure 100% data integrity for rural citizens."
                            tags={["Data Entry", "Verification", "NIC"]}
                        />
                        <RoleCard
                            icon={<Globe size={32} />}
                            title="Translation Squad"
                            desc="Translate complex legal jargon into regional languages (Telugu, Tamil, Marathi, and more)."
                            tags={["Linguistics", "Hindi", "Bengali"]}
                        />
                        <RoleCard
                            icon={<PenTool size={32} />}
                            title="Policy Research"
                            desc="Break down new bills and legislative changes into 'Plain Language' summaries that anyone can understand."
                            tags={["Law", "Policy", "Simplification"]}
                        />
                        <RoleCard
                            icon={<MessageSquare size={32} />}
                            title="Community Support"
                            desc="Answer citizen queries in the help hub and help them navigate difficult application processes."
                            tags={["Assistance", "Civic Education"]}
                        />
                        <RoleCard
                            icon={<Shield size={32} />}
                            title="Security Audit"
                            desc="Help us identify and report phishing sites that target vulnerable citizens by impersonating gov portals."
                            tags={["Cybersecurity", "Ethics"]}
                        />
                    </div>
                </div>
            </section>

            {/* --- RECOGNITION SECTION --- */}
            <section className="py-32 px-4">
                <div className="container mx-auto max-w-5xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-8">
                            <h2 className="text-4xl md:text-6xl font-black leading-tight text-gray-900 dark:text-white">
                                Why Volunteer <br />
                                with <span className="text-blue-600">CivicLens?</span>
                            </h2>
                            <p className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
                                We believe in "Radical Transparency". As a volunteer, you're not just a contributor; you're a steward of civic trust.
                            </p>
                            <div className="space-y-6">
                                <BenefitItem icon={<Award className="text-orange-500" />} title="Official Recognition" desc="Receive certificates endorsed by our NGO partners for your impact work." />
                                <BenefitItem icon={<Star className="text-yellow-500" />} title="Contributor Badges" desc="Showcase your contribution status on your public CivicLens profile." />
                                <BenefitItem icon={<Users className="text-blue-500" />} title="Expert Network" desc="Connect with senior policy analysts and top-tier software engineers." />
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-blue-600/10 rounded-[60px] blur-3xl" />
                            <div className="relative bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-[48px] p-12 shadow-2xl overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-xl" />
                                <h3 className="text-2xl font-black mb-8">Current Active Ops</h3>
                                <div className="space-y-4">
                                    <ProjectPulse title="Scheme Scraper for Jharkhand" progress={85} />
                                    <ProjectPulse title="Tamil Translation (Mobile App)" progress={40} />
                                    <ProjectPulse title="Aadhaar-ID Fix Guides" progress={92} />
                                </div>
                                <button className="w-full py-5 bg-gray-900 dark:bg-gray-700 text-white font-black rounded-2xl mt-12 hover:bg-black transition-all flex items-center justify-center gap-2">
                                    Apply for a Project <ArrowRight size={20} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- CTA SECTION --- */}
            <section className="py-24 px-4 bg-gray-900 text-white text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
                <div className="container mx-auto max-w-4xl relative z-10">
                    <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tight">Ready to serve?</h2>
                    <p className="text-xl text-gray-400 mb-12 leading-relaxed">
                        Join 200+ volunteers from 12 countries building the most <br className="hidden md:block" />
                        inclusive civic-tech platform in the world.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        <button className="px-12 py-5 bg-blue-600 text-white font-black rounded-[24px] hover:bg-blue-700 shadow-xl shadow-blue-500/20 transition-all">
                            Register as Volunteer
                        </button>
                        <Link href="/help" className="px-12 py-5 bg-white/10 text-white font-black rounded-[24px] hover:bg-white/20 transition-all">
                            Talk to a Lead
                        </Link>
                    </div>
                </div>
            </section>

        </div>
    );
}

function RoleCard({ icon, title, desc, tags }: any) {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="group"
        >
            <div className="bg-white dark:bg-gray-800 p-10 rounded-[40px] border border-gray-100 dark:border-gray-700 hover:border-blue-500 transition-all h-full relative overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-500/10">
                <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all transform group-hover:rotate-6">
                    {icon}
                </div>
                <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-4 transition-colors group-hover:text-blue-600">{title}</h3>
                <p className="text-gray-550 dark:text-gray-400 leading-relaxed text-sm mb-8">
                    {desc}
                </p>
                <div className="flex flex-wrap gap-2">
                    {tags.map((tag: string) => (
                        <span key={tag} className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 text-[10px] font-bold rounded-lg uppercase tracking-widest group-hover:bg-blue-50 dark:group-hover:bg-blue-900/10 group-hover:text-blue-600">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}

function BenefitItem({ icon, title, desc }: any) {
    return (
        <div className="flex gap-6">
            <div className="w-12 h-12 bg-gray-50 dark:bg-gray-800 rounded-2xl flex items-center justify-center shrink-0">
                {icon}
            </div>
            <div>
                <h4 className="font-black text-gray-900 dark:text-white mb-1">{title}</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{desc}</p>
            </div>
        </div>
    );
}

function ProjectPulse({ title, progress }: { title: string, progress: number }) {
    return (
        <div className="space-y-3">
            <div className="flex justify-between items-center text-xs font-bold text-gray-400 uppercase tracking-widest">
                <span>{title}</span>
                <span className="text-blue-600">{progress}%</span>
            </div>
            <div className="h-2 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${progress}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-blue-600"
                />
            </div>
        </div>
    );
}
