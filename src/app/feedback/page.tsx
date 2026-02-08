'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    AlertCircle, CheckCircle, ThumbsUp, MessageSquare,
    Shield, Users, ArrowRight, ExternalLink,
    Star, Heart, Zap, Award
} from 'lucide-react';
import Link from 'next/link';

export default function FeedbackPage() {
    const [activeTab, setActiveTab] = useState<'report' | 'suggest'>('report');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Mock Data for Recent Contributions
    const recentUpdates = [
        { id: 1, scheme: "PM Housing Scheme", type: "Correction", user: "Ravi K.", status: "Verified", votes: 45, time: "2 hours ago" },
        { id: 2, scheme: "Student Scholarship 2026", type: "Update", user: "Priya S.", status: "Pending", votes: 12, time: "5 hours ago" },
        { id: 3, scheme: "Kisan Credit Card", type: "Broken Link", user: "Amit B.", status: "Fixed", votes: 89, time: "1 day ago" },
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
        }, 1500);
    };

    if (isSuccess) {
        return (
            <div className="min-h-screen bg-white dark:bg-[#121212] flex items-center justify-center p-4">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-white dark:bg-gray-900 rounded-[48px] p-12 max-w-xl w-full text-center shadow-2xl border border-gray-100 dark:border-gray-800"
                >
                    <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-8 text-green-600 dark:text-green-400">
                        <CheckCircle size={48} />
                    </div>
                    <h2 className="text-4xl font-black text-gray-900 dark:text-white mb-4 tracking-tighter">Thank You, Citizen!</h2>
                    <p className="text-lg text-gray-500 dark:text-gray-400 mb-10 leading-relaxed">
                        Your contribution helps thousands of others access accurate information. Our team will verify your report within 24 hours.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button
                            onClick={() => setIsSuccess(false)}
                            className="flex-1 py-4 bg-gray-900 dark:bg-gray-800 text-white font-bold rounded-2xl hover:bg-black transition-all"
                        >
                            Submit Another
                        </button>
                        <Link href="/schemes" className="flex-1 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all">
                            View Schemes
                        </Link>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white dark:bg-[#121212] pb-24">

            {/* --- HERO SECTION --- */}
            <section className="pt-24 pb-16 px-4 bg-blue-50 dark:bg-blue-900/10 border-b border-blue-100 dark:border-blue-900/20">
                <div className="container mx-auto max-w-6xl">
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="flex-1 text-left">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-bold text-xs uppercase tracking-widest mb-6"
                            >
                                <Users size={14} /> Community Power
                            </motion.div>
                            <h1 className="text-4xl md:text-7xl font-black text-gray-900 dark:text-white mb-6 tracking-tighter">
                                Help us keep data <span className="text-blue-600">Accurate.</span>
                            </h1>
                            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl leading-relaxed">
                                CivicLens is community-driven. Report errors, update deadlines, or suggest new schemes to help your fellow citizens.
                            </p>
                        </div>
                        <div className="hidden lg:grid grid-cols-2 gap-4 flex-1">
                            <StatCard icon={<Star className="text-yellow-500" />} val="5,200+" label="Contributors" />
                            <StatCard icon={<CheckCircle className="text-green-500" />} val="12.4k" label="Verified Edits" />
                            <StatCard icon={<Heart className="text-red-500" />} val="98%" label="Accuracy Rate" />
                            <StatStat icon={<Zap className="text-blue-500" />} val="2h" label="Avg. Response" />
                        </div>
                    </div>
                </div>
            </section>

            <div className="container mx-auto px-4 max-w-6xl -mt-10 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                    {/* Main Form Area */}
                    <div className="lg:col-span-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="bg-white dark:bg-gray-900 rounded-[40px] shadow-2xl shadow-gray-200 dark:shadow-none border border-gray-100 dark:border-gray-800 overflow-hidden"
                        >

                            {/* Tabs */}
                            <div className="flex p-2 bg-gray-50 dark:bg-gray-800 border-b border-gray-100 dark:border-gray-800">
                                <TabButton
                                    active={activeTab === 'report'}
                                    onClick={() => setActiveTab('report')}
                                    icon={<AlertCircle size={18} />}
                                    label="Report Issue"
                                    activeColor="bg-red-600"
                                />
                                <TabButton
                                    active={activeTab === 'suggest'}
                                    onClick={() => setActiveTab('suggest')}
                                    icon={<MessageSquare size={18} />}
                                    label="Suggest Edit"
                                    activeColor="bg-blue-600"
                                />
                            </div>

                            <div className="p-8 md:p-12">
                                <form onSubmit={handleSubmit} className="space-y-8">

                                    <div className="space-y-4">
                                        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest">Which Scheme?</label>
                                        <input
                                            type="text"
                                            placeholder="e.g. PM Awas Yojana, Post-Matric Scholarship"
                                            className="w-full p-5 bg-gray-50 dark:bg-gray-800 border border-transparent focus:bg-white dark:focus:bg-gray-900 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 transition-all font-bold text-gray-900 dark:text-white"
                                            required
                                        />
                                    </div>

                                    <div className="space-y-4">
                                        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest">
                                            {activeTab === 'report' ? "What's the issue?" : "What should we add?"}
                                        </label>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                            {(activeTab === 'report'
                                                ? ['Deadlines', 'Broken Link', 'Eligibility', 'Outdated']
                                                : ['New Benefit', 'Missing Doc', 'Application Tip', 'Local Office']
                                            ).map(opt => (
                                                <label key={opt} className="flex flex-col items-center justify-center p-4 border border-gray-100 dark:border-gray-700 rounded-2xl cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/10 hover:border-blue-200 transition-all">
                                                    <input type="radio" name="sub-type" className="hidden" />
                                                    <span className="text-[10px] font-black text-gray-500 uppercase text-center">{opt}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest">Details</label>
                                        <textarea
                                            rows={5}
                                            placeholder={activeTab === 'report' ? "Describe the error you found..." : "Share the correct information..."}
                                            className="w-full p-6 bg-gray-50 dark:bg-gray-800 border border-transparent focus:bg-white dark:focus:bg-gray-900 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-gray-900 dark:text-white resize-none"
                                            required
                                        ></textarea>
                                    </div>

                                    <div className="space-y-4">
                                        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest">Source URL (Optional)</label>
                                        <div className="relative">
                                            <ExternalLink size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                            <input
                                                type="url"
                                                placeholder="Official government notification link..."
                                                className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-800 border border-transparent focus:bg-white dark:focus:bg-gray-900 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 transition-all text-sm font-medium"
                                            />
                                        </div>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Providing a source helps us verify faster.</p>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className={`w-full py-5 text-white font-black text-lg rounded-[24px] transition-all shadow-xl flex items-center justify-center gap-3 ${activeTab === 'report'
                                            ? 'bg-red-600 hover:bg-red-700 shadow-red-500/20'
                                            : 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/20'
                                            }`}
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Verifying...
                                            </>
                                        ) : (
                                            <>{activeTab === 'report' ? 'Log Crisis Report' : 'Submit Knowledge Update'} <ArrowRight size={20} /></>
                                        )}
                                    </button>

                                </form>
                            </div>
                        </motion.div>
                    </div>

                    {/* Sidebar: Community Activity */}
                    <div className="lg:col-span-4 space-y-8">
                        <div className="bg-gray-50 dark:bg-gray-900 rounded-[40px] p-8 border border-gray-100 dark:border-gray-800">
                            <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-8 flex items-center gap-3">
                                <ActivityIcon /> Recent Activity
                            </h3>

                            <div className="space-y-8">
                                {recentUpdates.map(update => (
                                    <div key={update.id} className="relative pl-6 border-l-2 border-gray-100 dark:border-gray-800">
                                        <div className={`absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full ${update.status === 'Verified' ? 'bg-green-500' : (update.status === 'Fixed' ? 'bg-blue-500' : 'bg-orange-400')
                                            }`} />
                                        <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{update.time}</div>
                                        <h4 className="font-bold text-gray-900 dark:text-white text-sm mb-2">{update.scheme}</h4>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-[10px] font-black">
                                                    {update.user.charAt(0)}
                                                </div>
                                                <span className="text-xs font-bold text-gray-500">{update.user}</span>
                                            </div>
                                            <div className="flex items-center gap-1 text-[10px] font-black text-gray-400">
                                                <ThumbsUp size={12} /> {update.votes}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <button className="w-full mt-10 py-4 bg-white dark:bg-gray-800 text-sm font-black text-blue-600 dark:text-blue-400 rounded-2xl border border-blue-50 dark:border-blue-900/30 hover:border-blue-600 transition-all">
                                View Leaderboard
                            </button>
                        </div>

                        <div className="bg-blue-600 rounded-[40px] p-10 text-white relative overflow-hidden group shadow-2xl shadow-blue-500/40">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:scale-150 transition-transform duration-700" />
                            <Award className="mb-6 opacity-80" size={40} />
                            <h3 className="text-2xl font-black mb-4">Earn Trust Badges</h3>
                            <p className="text-blue-100 text-sm mb-10 leading-relaxed">
                                Active contributors can apply to become trusted verifiers and help moderate community inputs.
                            </p>
                            <Link href="/volunteer" className="w-full py-4 bg-white text-blue-600 font-bold rounded-2xl hover:bg-blue-50 transition-all flex items-center justify-center gap-2">
                                Learn More <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

function StatCard({ icon, val, label }: any) {
    return (
        <div className="p-6 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-3xl text-center shadow-sm">
            <div className="w-10 h-10 bg-gray-50 dark:bg-gray-900 rounded-xl flex items-center justify-center mx-auto mb-4">{icon}</div>
            <div className="text-2xl font-black text-gray-900 dark:text-white">{val}</div>
            <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{label}</div>
        </div>
    );
}

function StatStat({ icon, val, label }: any) {
    return (
        <div className="p-6 bg-blue-600 rounded-3xl text-center text-white shadow-xl shadow-blue-500/20">
            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-4">{icon}</div>
            <div className="text-2xl font-black">{val}</div>
            <div className="text-[10px] font-black text-blue-100 uppercase tracking-widest">{label}</div>
        </div>
    );
}

function TabButton({ active, onClick, icon, label, activeColor }: any) {
    return (
        <button
            onClick={onClick}
            className={`flex-1 py-4 flex flex-col items-center justify-center gap-2 rounded-2xl transition-all ${active
                    ? `${activeColor} text-white shadow-lg`
                    : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700/50'
                }`}
        >
            {icon}
            <span className="text-[11px] font-black uppercase tracking-widest">{label}</span>
        </button>
    );
}

function ActivityIcon() {
    return (
        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 text-blue-100 rounded-xl flex items-center justify-center p-2">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-blue-600">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </div>
    );
}
