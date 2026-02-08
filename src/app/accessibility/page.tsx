'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
    Accessibility, Zap, Eye, Type, Globe,
    Check, MousePointer2, Smartphone, ShieldCheck,
    Volume2, Move, AlertCircle, Info, RefreshCw
} from 'lucide-react';
import { usePreferences } from '@/context/PreferencesContext';
import { useState } from 'react';

export default function AccessibilityCenter() {
    const {
        isLowBandwidth, toggleLowBandwidth,
        isHighContrast, toggleHighContrast,
        isReducedMotion, toggleReducedMotion,
        fontSize, setFontSize,
        language, setLanguage,
        theme, setTheme
    } = usePreferences();

    const [resetting, setResetting] = useState(false);

    const resetSettings = () => {
        setResetting(true);
        setTimeout(() => {
            // Internal logic for reset could be more complex, 
            // but for demo we just show the animation
            setResetting(false);
            window.location.reload();
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-white dark:bg-[#121212] transition-colors duration-500">

            {/* --- HERO SECTION --- */}
            <section className="pt-32 pb-20 px-4 bg-slate-50 dark:bg-slate-900/20 border-b border-slate-100 dark:border-slate-800 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/50 dark:bg-blue-900/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />

                <div className="container mx-auto max-w-6xl relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-widest mb-6 border border-blue-100 dark:border-blue-800"
                    >
                        <Accessibility size={14} /> Universal Design
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-7xl font-black text-gray-900 dark:text-white tracking-tighter mb-6"
                    >
                        Accessibility <span className="text-blue-600">Center</span>.
                    </motion.h1>
                    <p className="text-xl text-gray-500 dark:text-gray-400 font-medium max-w-2xl mx-auto leading-relaxed">
                        Adjust your reading and interaction experience to suit your needs.
                        All changes are applied instantly and saved locally.
                    </p>
                </div>
            </section>

            {/* --- CORE SETTINGS --- */}
            <section className="py-20 px-4">
                <div className="container mx-auto max-w-5xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                        {/* 1. Visibility & Contrast */}
                        <div className="space-y-6">
                            <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest px-2">Visibility & Vision</h3>

                            <ToggleButton
                                active={isHighContrast}
                                onClick={toggleHighContrast}
                                icon={<Eye />}
                                title="High Contrast Mode"
                                description="Increases contrast for better text readability."
                                badge="A+"
                            />

                            <ToggleButton
                                active={theme === 'dark'}
                                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                                icon={<Smartphone />}
                                title="Night Mode (Dark Theme)"
                                description="Switches the interface to a dark color palette."
                            />
                        </div>

                        {/* 2. Bandwidth & Performance */}
                        <div className="space-y-6">
                            <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest px-2">Data & Motion</h3>

                            <ToggleButton
                                active={isLowBandwidth}
                                onClick={toggleLowBandwidth}
                                icon={<Zap />}
                                title="Low-Bandwidth Mode"
                                description="Disables heavy animations and high-res imagery."
                                badge="DATA SAVER"
                            />

                            <ToggleButton
                                active={isReducedMotion}
                                onClick={toggleReducedMotion}
                                icon={<Move />}
                                title="Reduced Motion"
                                description="Minimizes sliding and scaling effects across the site."
                            />
                        </div>

                        {/* 3. Typography Controls */}
                        <div className="bg-slate-50 dark:bg-slate-900/40 p-10 rounded-[40px] border border-slate-100 dark:border-slate-800 md:col-span-2">
                            <div className="flex flex-col md:flex-row items-center justify-between gap-10">
                                <div className="space-y-4 max-w-md">
                                    <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-2xl flex items-center justify-center text-blue-600 shadow-sm">
                                        <Type size={24} />
                                    </div>
                                    <h3 className="text-2xl font-black text-gray-900 dark:text-white">Font Size Controls</h3>
                                    <p className="text-gray-500 dark:text-gray-400 font-medium">
                                        Scale text size for a comfortable reading experience. Standard is optimized for most displays.
                                    </p>
                                </div>

                                <div className="flex p-2 bg-white dark:bg-gray-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm w-full md:w-auto overflow-hidden">
                                    <SizeTab active={fontSize === 'standard'} onClick={() => setFontSize('standard')} label="Standard" sizeText="Aa" />
                                    <SizeTab active={fontSize === 'large'} onClick={() => setFontSize('large')} label="Large" sizeText="Aa" extraClass="text-lg" />
                                    <SizeTab active={fontSize === 'extra-large'} onClick={() => setFontSize('extra-large')} label="XL" sizeText="Aa" extraClass="text-2xl" />
                                </div>
                            </div>
                        </div>

                        {/* 4. Language Selection */}
                        <div className="bg-blue-600 p-10 rounded-[40px] text-white md:col-span-2 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none group-hover:scale-110 transition-transform duration-700">
                                <Globe size={180} />
                            </div>

                            <div className="flex flex-col md:flex-row items-center justify-between gap-10 relative z-10">
                                <div className="space-y-4 max-w-md">
                                    <h3 className="text-3xl font-black tracking-tight">System Language</h3>
                                    <p className="text-blue-100 font-medium opacity-80">
                                        CivicLens supports regional languages to ensure no citizen is left behind. Change applies to all tools.
                                    </p>
                                </div>

                                <div className="flex flex-wrap justify-center gap-4">
                                    <LangBtn active={language === 'EN'} onClick={() => setLanguage('EN')} label="English" native="EN" />
                                    <LangBtn active={language === 'HI'} onClick={() => setLanguage('HI')} label="हिन्दी" native="HI" />
                                    <LangBtn active={language === 'BN'} onClick={() => setLanguage('BN')} label="বাংলা" native="BN" />
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* --- RESET UTILITY --- */}
            <section className="py-24 border-t border-slate-100 dark:border-slate-800">
                <div className="container mx-auto max-w-4xl px-4 text-center">
                    <button
                        onClick={resetSettings}
                        disabled={resetting}
                        className="group flex flex-col items-center gap-4 mx-auto"
                    >
                        <div className={`w-16 h-16 rounded-3xl border border-slate-200 dark:border-slate-700 flex items-center justify-center text-gray-400 group-hover:text-red-500 group-hover:bg-red-50 dark:group-hover:bg-red-900/20 transition-all ${resetting ? 'animate-spin' : ''}`}>
                            <RefreshCw size={24} />
                        </div>
                        <div>
                            <span className="text-sm font-black text-gray-900 dark:text-white block">Restore to Factory Default</span>
                            <span className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1 block">Clear all accessibility overrides</span>
                        </div>
                    </button>
                </div>
            </section>

            {/* --- INFORMATION STRIP --- */}
            <div className="bg-slate-900 text-white py-12">
                <div className="container mx-auto max-w-6xl px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
                        <InfoItem
                            icon={<ShieldCheck size={20} className="text-blue-500" />}
                            title="Privacy Committed"
                            text="Settings are stored locally in your browser. No data is synced to external servers."
                        />
                        <InfoItem
                            icon={<Accessibility size={20} className="text-green-500" />}
                            title="WCAG 2.1 Compliant"
                            text="Our interface meets international AA standards for web accessibility."
                        />
                        <InfoItem
                            icon={<Volume2 size={20} className="text-purple-500" />}
                            title="Screen Reader Optimised"
                            text="Markup is semantically structured for ARIA and screen-reader devices."
                        />
                    </div>
                </div>
            </div>

        </div>
    );
}

function ToggleButton({ active, onClick, icon, title, description, badge }: any) {
    return (
        <button
            onClick={onClick}
            className={`w-full p-8 rounded-[40px] border transition-all text-left flex items-start gap-6 group relative overflow-hidden ${active
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-white dark:bg-gray-900 border-slate-100 dark:border-slate-800 text-gray-900 dark:text-white hover:border-blue-500/30 shadow-sm'
                }`}
        >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${active
                    ? 'bg-white/20'
                    : 'bg-slate-50 dark:bg-gray-800 text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600'
                }`}>
                {icon}
            </div>
            <div className="space-y-1">
                <div className="flex items-center gap-2">
                    <span className="font-black text-xl tracking-tight">{title}</span>
                    {badge && (
                        <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${active ? 'bg-white/20 text-white' : 'bg-blue-50 text-blue-600'}`}>
                            {badge}
                        </span>
                    )}
                </div>
                <p className={`text-sm font-medium ${active ? 'text-blue-100 opacity-80' : 'text-gray-500 dark:text-gray-400'}`}>
                    {description}
                </p>
            </div>

            <div className="absolute top-8 right-8">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${active ? 'bg-white border-white' : 'border-slate-200 dark:border-slate-700'
                    }`}>
                    {active && <Check size={14} className="text-blue-600" />}
                </div>
            </div>
        </button>
    );
}

function SizeTab({ active, onClick, label, sizeText, extraClass = "" }: any) {
    return (
        <button
            onClick={onClick}
            className={`flex flex-col items-center justify-center px-10 py-5 rounded-2xl transition-all ${active
                    ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20'
                    : 'text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
        >
            <span className={`font-black mb-1 ${extraClass}`}>{sizeText}</span>
            <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
        </button>
    );
}

function LangBtn({ active, onClick, label, native }: any) {
    return (
        <button
            onClick={onClick}
            className={`w-32 h-32 rounded-3xl border transition-all flex flex-col items-center justify-center gap-2 ${active
                    ? 'bg-white text-blue-600 border-white shadow-2xl'
                    : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                }`}
        >
            <span className="text-2xl font-black">{native}</span>
            <span className="text-xs font-bold uppercase tracking-widest opacity-70">{label}</span>
            {active && (
                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
            )}
        </button>
    );
}

function InfoItem({ icon, title, text }: any) {
    return (
        <div className="space-y-3">
            <div className="flex items-center gap-3">
                {icon}
                <h4 className="font-black text-sm uppercase tracking-widest">{title}</h4>
            </div>
            <p className="text-sm text-slate-400 font-medium leading-relaxed">
                {text}
            </p>
        </div>
    );
}
