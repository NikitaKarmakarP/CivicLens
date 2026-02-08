'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
    Sparkles, Send, Bot, User,
    Shield, ArrowRight, Zap, Info,
    MessageSquare, Globe, Search
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export default function AIAssistantPage() {
    const [messages, setMessages] = useState([
        { role: 'bot', text: 'Hello! I am your Civic AI. Ask me anything about government schemes, eligibility, or policy documents.' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    const handleSend = () => {
        if (!input.trim()) return;
        const userMsg = input;
        setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setInput('');
        setIsTyping(true);

        setTimeout(() => {
            setMessages(prev => [...prev, { role: 'bot', text: `I've analyzed the latest policy documents for you. Based on your query about "${userMsg}", you should check the PM-Kisan portal for the revised eligibility criteria effective from March 2026.` }]);
            setIsTyping(false);
        }, 1500);
    };

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    return (
        <div className="min-h-screen bg-white dark:bg-[#121212] flex flex-col pt-20">

            {/* --- HEADER --- */}
            <header className="py-8 px-4 border-b border-gray-100 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl sticky top-20 z-10">
                <div className="container mx-auto max-w-4xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                            <Sparkles size={24} />
                        </div>
                        <div>
                            <h1 className="text-xl font-black text-gray-900 dark:text-white">Civic AI <span className="text-[10px] bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded-full uppercase ml-2">Beta</span></h1>
                            <div className="flex items-center gap-1.5">
                                <span className="w-2 h-2 bg-green-500 rounded-full" />
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Grounding in NIC Data</span>
                            </div>
                        </div>
                    </div>
                    <div className="hidden md:flex items-center gap-6">
                        <StatusItem icon={<Search size={14} />} label="Policy Indexing" status="Online" />
                        <StatusItem icon={<Shield size={14} />} label="Privacy Guard" status="Active" />
                    </div>
                </div>
            </header>

            {/* --- CHAT AREA --- */}
            <main className="flex-1 overflow-y-auto p-4 md:p-8">
                <div className="container mx-auto max-w-4xl space-y-8 pb-32">
                    <AnimatePresence>
                        {messages.map((msg, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                            >
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${msg.role === 'bot' ? 'bg-blue-600 text-white shadow-lg' : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
                                    }`}>
                                    {msg.role === 'bot' ? <Bot size={20} /> : <User size={20} />}
                                </div>
                                <div className={`max-w-[80%] p-6 rounded-3xl ${msg.role === 'bot'
                                        ? 'bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm'
                                        : 'bg-blue-600 text-white shadow-xl shadow-blue-500/10'
                                    }`}>
                                    <p className="text-sm md:text-base leading-relaxed font-medium">
                                        {msg.text}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                        {isTyping && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-start gap-4">
                                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shrink-0">
                                    <Bot size={20} />
                                </div>
                                <div className="p-6 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700">
                                    <div className="flex gap-1">
                                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce" />
                                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce delay-75" />
                                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce delay-150" />
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                    <div ref={scrollRef} />
                </div>
            </main>

            {/* --- INPUT BAR --- */}
            <footer className="p-4 md:p-12 border-t border-gray-100 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl sticky bottom-0">
                <div className="container mx-auto max-w-4xl">
                    <div className="flex flex-col gap-4">
                        <div className="flex gap-4">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="E.g., I am a farmer from Bengal, what subsidies can I get for drip irrigation?"
                                className="flex-1 p-6 rounded-[24px] bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 outline-none focus:ring-4 ring-blue-500/10 text-gray-900 dark:text-white font-medium"
                            />
                            <button
                                onClick={handleSend}
                                className="w-16 h-16 bg-blue-600 text-white rounded-[24px] flex items-center justify-center shadow-xl shadow-blue-500/20 hover:bg-black transition-all"
                            >
                                <Send size={24} />
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <SuggestionChip text="Education Loan Interest" />
                            <SuggestionChip text="MSME New Criteria" />
                            <SuggestionChip text="PMAY Eligibility" />
                        </div>
                    </div>
                </div>
            </footer>

        </div>
    );
}

function StatusItem({ icon, label, status }: any) {
    return (
        <div className="flex items-center gap-2">
            <div className="text-gray-400">{icon}</div>
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{label}:</span>
            <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{status}</span>
        </div>
    );
}

function SuggestionChip({ text }: { text: string }) {
    return (
        <button className="px-4 py-2 bg-gray-50 dark:bg-gray-800 text-[10px] font-bold text-gray-500 dark:text-gray-400 rounded-full border border-gray-100 dark:border-gray-700 hover:border-blue-500 transition-all uppercase tracking-widest">
            {text}
        </button>
    );
}
