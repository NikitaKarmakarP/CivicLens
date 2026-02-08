'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import schemesData from '@/data/schemes.json';
import { rankSchemes, UserProfile } from '@/utils/ranking';
import SchemeCard from '@/components/SchemeCard';
import {
    Search, Filter, ArrowUpDown, X,
    Sparkles, Globe, Shield, Zap,
    LayoutGrid, List, SlidersHorizontal,
    Monitor, Activity, Heart
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SchemesPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SchemesContent />
        </Suspense>
    );
}

function SchemesContent() {
    const searchParams = useSearchParams();
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const query = searchParams.get('search');
        if (query) setSearchQuery(query);
    }, [searchParams]);

    const [activeCategory, setActiveCategory] = useState('All');
    const [activeState, setActiveState] = useState('All');
    const [sortBy, setSortBy] = useState('relevant');
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    // Profile toggle for demo
    const [userProfile, setUserProfile] = useState<UserProfile>({
        income: 300000,
        age: 24,
        state: 'All India'
    });

    const categories = ['All', 'Housing', 'Education', 'Agriculture', 'Business', 'Social Welfare', 'Health'];
    const states = ['All', 'All India', 'West Bengal', 'Maharashtra', 'Karnataka', 'Delhi'];

    const filteredSchemes = useMemo(() => {
        // @ts-ignore
        let list = rankSchemes(schemesData, userProfile);

        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            list = list.filter(s =>
                s.title.toLowerCase().includes(query) ||
                s.description.toLowerCase().includes(query)
            );
        }

        if (activeCategory !== 'All') {
            // @ts-ignore
            list = list.filter(s => s.category === activeCategory);
        }

        if (activeState !== 'All') {
            // @ts-ignore
            list = list.filter(s => s.region === activeState || s.region === 'All India');
        }

        return list.sort((a, b) => {
            if (sortBy === 'deadline') return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
            if (sortBy === 'benefit') return (b.id.length) - (a.id.length);
            return 0;
        });
    }, [userProfile, searchQuery, activeCategory, activeState, sortBy]);

    return (
        <div className="min-h-screen bg-white dark:bg-[#121212]">

            {/* --- HERO SECTION --- */}
            <section className="pt-32 pb-16 px-4 bg-blue-50 dark:bg-blue-900/10 border-b border-blue-100 dark:border-blue-800/30 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100/50 dark:bg-blue-900/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />

                <div className="container mx-auto max-w-6xl relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
                        <div className="max-w-2xl">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-bold text-xs uppercase tracking-widest mb-6 border border-blue-200 dark:border-blue-800"
                            >
                                <Zap size={14} /> Real-Time Discovery Engine
                            </motion.div>
                            <motion.h1
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-4xl md:text-8xl font-black text-slate-900 dark:text-white mb-6 tracking-tighter"
                            >
                                Schemes <span className="text-blue-600 italic">Explorer</span>.
                            </motion.h1>
                            <p className="text-xl text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                                Browsing <span className="text-blue-600 font-black">{filteredSchemes.length}</span> verified programs
                                for <span className="text-slate-900 dark:text-white font-black">{userProfile.state} residents.</span>
                            </p>
                        </div>

                        {/* Profile Persona Display */}
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-[32px] border border-gray-100 dark:border-gray-700 shadow-xl shadow-blue-500/5 min-w-[300px]">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white">
                                    <Activity size={24} />
                                </div>
                                <div className="flex-1">
                                    <div className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Active Persona</div>
                                    <div className="text-sm font-black text-gray-900 dark:text-white">Profile: {userProfile.income <= 100000 ? 'Low Income' : 'Middle Class'}</div>
                                </div>
                            </div>
                            <div className="flex justify-between items-center pt-4 border-t border-gray-50 dark:border-gray-700">
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Age: {userProfile.age} | State: {userProfile.state}</span>
                                <button
                                    onClick={() => setUserProfile(p => ({ ...p, income: p.income === 100000 ? 500000 : 100000, state: p.state === 'West Bengal' ? 'All India' : 'West Bengal' }))}
                                    className="text-[10px] font-black text-blue-600 hover:text-black transition-colors uppercase tracking-widest underline"
                                >
                                    Switch Persona
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* CINEMATIC SEARCH BAR */}
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-[32px] opacity-20 group-hover:opacity-40 transition-opacity blur" />
                        <div className="relative bg-white dark:bg-gray-900 rounded-[32px] p-2 flex flex-col md:flex-row gap-2 border border-blue-100 dark:border-gray-800 shadow-2xl">
                            <div className="flex-1 relative">
                                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search by keywords (e.g. scholarship, solar, business loan)..."
                                    className="w-full pl-16 pr-6 py-5 bg-transparent outline-none text-lg font-black text-gray-900 dark:text-white placeholder:text-gray-300 dark:placeholder:text-gray-600"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <div className="h-full items-center hidden md:flex gap-2 pr-2">
                                <FilterSelect value={activeState} onChange={setActiveState} options={states} />
                                <FilterSelect value={sortBy} onChange={setSortBy} options={['relevant', 'deadline', 'benefit']} />
                                <button className="px-10 py-5 bg-blue-600 text-white font-black rounded-[24px] hover:bg-black transition-all">
                                    Search Database
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- RESULTS GRID --- */}
            <section className="py-24 px-4">
                <div className="container mx-auto max-w-6xl">

                    {/* Secondary Filters */}
                    <div className="flex flex-wrap items-center justify-between gap-6 mb-16 px-4">
                        <div className="flex gap-2 overflow-x-auto scrollbar-none pb-2">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all border 
                                        ${activeCategory === cat
                                            ? 'bg-gray-900 text-white border-gray-900 shadow-xl'
                                            : 'bg-white dark:bg-gray-800 text-gray-500 border-gray-100 dark:border-gray-700 hover:border-blue-600'
                                        }
                                    `}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                        <div className="flex items-center gap-2 p-1 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
                            <ViewBtn active={viewMode === 'grid'} onClick={() => setViewMode('grid')} icon={<LayoutGrid size={18} />} />
                            <ViewBtn active={viewMode === 'list'} onClick={() => setViewMode('list')} icon={<List size={18} />} />
                        </div>
                    </div>

                    <div className="min-h-[600px]">
                        <AnimatePresence mode="popLayout">
                            {filteredSchemes.length > 0 ? (
                                <motion.div
                                    layout
                                    className={`grid gap-8 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}
                                >
                                    {filteredSchemes.map((scheme) => (
                                        <SchemeCard key={scheme.id} scheme={scheme} />
                                    ))}
                                </motion.div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="flex flex-col items-center justify-center py-40 text-center bg-gray-50 dark:bg-gray-900/50 rounded-[48px] border-2 border-dashed border-gray-100 dark:border-gray-800"
                                >
                                    <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-6 text-gray-400">
                                        <Search size={40} />
                                    </div>
                                    <h3 className="text-3xl font-black text-gray-900 dark:text-white">No matches found</h3>
                                    <p className="text-gray-400 font-medium max-w-sm mt-4">Try relaxing your filters or searching with broader terms.</p>
                                    <button
                                        onClick={() => { setSearchQuery(''); setActiveCategory('All'); setActiveState('All'); }}
                                        className="mt-10 px-10 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-black rounded-2xl hover:bg-blue-600 transition-all uppercase tracking-widest text-xs"
                                    >
                                        Clear All Search Details
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </section>

        </div>
    );
}

function FilterSelect({ value, onChange, options }: any) {
    return (
        <select
            className="px-6 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl text-xs font-black text-gray-900 dark:text-white uppercase tracking-tighter outline-none cursor-pointer"
            value={value}
            onChange={(e) => onChange(e.target.value)}
        >
            {options.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
        </select>
    );
}

function ViewBtn({ active, onClick, icon }: any) {
    return (
        <button
            onClick={onClick}
            className={`p-3 rounded-xl transition-all ${active ? 'bg-white dark:bg-gray-700 text-blue-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
        >
            {icon}
        </button>
    );
}
