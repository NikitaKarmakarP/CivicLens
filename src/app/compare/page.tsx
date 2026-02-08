'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Plus, AlertCircle, ArrowRight, Trash2, scale, Award, FileText, Clock, BarChart3, ChevronDown } from 'lucide-react';
import schemesData from '@/data/schemes.json';

// Types for better structure
interface Scheme {
    id: string;
    title: string;
    category: string;
    deadline: string;
    benefits: string[];
    incomeLimit: number;
    ageMin: number;
    region: string;
}

// Mocked helper to get detailed comparison data not in JSON
const getSchemeDetails = (scheme: Scheme) => {
    const isHousing = scheme.category === 'Housing';
    const isEducation = scheme.category === 'Education';
    const isAgri = scheme.category === 'Agriculture';

    return {
        complexity: isHousing ? 'High' : (isEducation ? 'Medium' : 'Low'),
        documents: isHousing
            ? ['Aadhaar', 'Income Cert', 'Land Deed', 'Bank Stmt']
            : (isEducation ? ['Student ID', 'Mark Sheet', 'Income Cert'] : ['Kisan Card', 'Land Record']),
        processingTime: isHousing ? '3-6 Months' : (isEducation ? '1-2 Months' : '15 Days'),
        successRate: isHousing ? '65%' : (isEducation ? '85%' : '92%'),
    };
};

export default function ComparePage() {
    // Start with 2 schemes selected for demo
    const [selectedSchemes, setSelectedSchemes] = useState<Scheme[]>(
        schemesData.slice(0, 2).map(s => s as Scheme)
    );
    const [isAdding, setIsAdding] = useState(false);

    // Mock User Profile for "Best Match" logic
    const userProfile = { income: 250000, age: 22, occupation: 'Student' };

    const handleAddScheme = (schemeId: string) => {
        const schemeToAdd = schemesData.find(s => s.id === schemeId);
        if (schemeToAdd && !selectedSchemes.find(s => s.id === schemeId)) {
            if (selectedSchemes.length < 3) {
                setSelectedSchemes([...selectedSchemes, schemeToAdd as Scheme]);
                setIsAdding(false);
            }
        }
    };

    const handleRemoveScheme = (schemeId: string) => {
        setSelectedSchemes(selectedSchemes.filter(s => s.id !== schemeId));
    };

    const calculateMatch = (scheme: Scheme) => {
        let score = 0;
        if (userProfile.income <= scheme.incomeLimit) score += 40;
        if (userProfile.age >= scheme.ageMin) score += 30;
        // Boost score for random variation in demo
        return score + Math.floor(Math.random() * 20);
    };

    const availableSchemes = schemesData.filter(s => !selectedSchemes.find(sel => sel.id === s.id));

    return (
        <div className="min-h-screen bg-gray-50 pb-20 pt-8">
            <div className="container mx-auto px-4 max-w-6xl">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Compare Schemes</h1>
                        <p className="text-gray-500">Side-by-side comparison to help you decide.</p>
                    </div>

                    {selectedSchemes.length < 3 ? (
                        <div className="relative">
                            <button
                                onClick={() => setIsAdding(!isAdding)}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-200 transition-all"
                            >
                                <Plus size={18} /> Add Scheme
                            </button>

                            {/* Add Scheme Dropdown */}
                            <AnimatePresence>
                                {isAdding && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="absolute top-full right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-100 p-2 z-50 max-h-60 overflow-y-auto"
                                    >
                                        {availableSchemes.map(s => (
                                            <button
                                                key={s.id}
                                                onClick={() => handleAddScheme(s.id)}
                                                className="w-full text-left p-3 hover:bg-gray-50 rounded-lg text-sm text-gray-700 font-medium transition-colors"
                                            >
                                                {s.title}
                                            </button>
                                        ))}
                                        {availableSchemes.length === 0 && (
                                            <div className="p-4 text-center text-gray-400 text-xs">No more schemes to add</div>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <div className="bg-yellow-50 text-orange-700 px-4 py-2 rounded-lg text-sm font-medium border border-yellow-200">
                            Maximum 3 schemes selected
                        </div>
                    )}
                </div>

                {/* Comparison Grid */}
                <div className="bg-white rounded-3xl shadow-xl shadow-gray-100 border border-gray-100 overflow-hidden">

                    {selectedSchemes.length === 0 ? (
                        <div className="p-20 text-center">
                            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                                <BarChart3 size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">No schemes selected</h3>
                            <p className="text-gray-500 mt-2">Add schemes to compare their benefits.</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[800px]">
                                <thead>
                                    <tr>
                                        <th className="w-48 p-6 text-left bg-gray-50/50 border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider sticky left-0 z-10 backdrop-blur-md">
                                            Comparison Criteria
                                        </th>
                                        {selectedSchemes.map(scheme => {
                                            const matchScore = calculateMatch(scheme);
                                            const isRecommended = matchScore > 85;

                                            return (
                                                <th key={scheme.id} className="w-80 p-6 text-left border-b border-gray-100 align-top relative group">
                                                    {isRecommended && (
                                                        <div className="absolute top-0 left-0 right-0 bg-green-500 text-white text-[10px] font-bold text-center py-1 uppercase tracking-wide">
                                                            Best Match For You
                                                        </div>
                                                    )}
                                                    <div className={`mt-4 ${isRecommended ? 'pt-2' : ''}`}>
                                                        <button
                                                            onClick={() => handleRemoveScheme(scheme.id)}
                                                            className="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                                                        >
                                                            <Trash2 size={16} />
                                                        </button>
                                                        <div className="text-xs font-bold text-blue-600 mb-1 uppercase tracking-wider">{scheme.category}</div>
                                                        <h3 className="text-lg font-bold text-gray-900 leading-tight mb-2 h-14 line-clamp-2">
                                                            {scheme.title}
                                                        </h3>
                                                        <Link href={`/schemes/${scheme.id}`} className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors">
                                                            View Details <ArrowRight size={14} className="ml-1" />
                                                        </Link>
                                                    </div>
                                                </th>
                                            );
                                        })}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {/* Row 1: Benefits (Most Important) */}
                                    <tr>
                                        <td className="p-6 font-bold text-gray-900 bg-gray-50/30 sticky left-0 z-10 backdrop-blur-sm">
                                            <div className="flex items-center gap-2"><Award size={16} className="text-blue-500" /> Key Benefits</div>
                                        </td>
                                        {selectedSchemes.map(scheme => (
                                            <td key={scheme.id} className="p-6 align-top">
                                                <ul className="space-y-2">
                                                    {scheme.benefits.map((benefit, i) => (
                                                        <li key={i} className="flex items-start gap-2 text-sm text-gray-700 font-medium">
                                                            <Check size={14} className="text-green-500 mt-0.5 shrink-0" /> {benefit}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </td>
                                        ))}
                                    </tr>

                                    {/* Row 2: Eligibility */}
                                    <tr>
                                        <td className="p-6 font-medium text-gray-500 bg-gray-50/30 sticky left-0 z-10 backdrop-blur-sm">Only For</td>
                                        {selectedSchemes.map(scheme => (
                                            <td key={scheme.id} className="p-6 align-top text-sm">
                                                <div className="space-y-1">
                                                    <div className="flex justify-between border-b border-gray-100 pb-1 mb-1">
                                                        <span className="text-gray-400">Income &lt;</span>
                                                        <span className="font-semibold">₹{(scheme.incomeLimit / 100000).toFixed(1)}L /mo</span>
                                                    </div>
                                                    <div className="flex justify-between border-b border-gray-100 pb-1 mb-1">
                                                        <span className="text-gray-400">Min Age</span>
                                                        <span className="font-semibold">{scheme.ageMin} Yrs</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-gray-400">Region</span>
                                                        <span className="font-semibold">{scheme.region}</span>
                                                    </div>
                                                </div>
                                            </td>
                                        ))}
                                    </tr>

                                    {/* Row 3: Documents (Mocked) */}
                                    <tr>
                                        <td className="p-6 font-medium text-gray-500 bg-gray-50/30 sticky left-0 z-10 backdrop-blur-sm">
                                            <div className="flex items-center gap-2"><FileText size={16} className="text-gray-400" /> Documents</div>
                                        </td>
                                        {selectedSchemes.map(scheme => {
                                            const details = getSchemeDetails(scheme);
                                            return (
                                                <td key={scheme.id} className="p-6 align-top">
                                                    <div className="flex flex-wrap gap-1">
                                                        {details.documents.map((doc, i) => (
                                                            <span key={i} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-medium border border-gray-200">
                                                                {doc}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </td>
                                            );
                                        })}
                                    </tr>

                                    {/* Row 4: Complexity & Timing (Mocked) */}
                                    <tr>
                                        <td className="p-6 font-medium text-gray-500 bg-gray-50/30 sticky left-0 z-10 backdrop-blur-sm">
                                            <div className="flex items-center gap-2"><Clock size={16} className="text-gray-400" /> Process</div>
                                        </td>
                                        {selectedSchemes.map(scheme => {
                                            const details = getSchemeDetails(scheme);
                                            return (
                                                <td key={scheme.id} className="p-6 align-top">
                                                    <div className="grid grid-cols-2 gap-4">
                                                        <div>
                                                            <div className="text-[10px] text-gray-400 uppercase font-bold">Time</div>
                                                            <div className="text-sm font-medium text-gray-900">{details.processingTime}</div>
                                                        </div>
                                                        <div>
                                                            <div className="text-[10px] text-gray-400 uppercase font-bold">Complexity</div>
                                                            <div className={`text-sm font-bold ${details.complexity === 'High' ? 'text-red-500' : (details.complexity === 'Medium' ? 'text-orange-500' : 'text-green-500')
                                                                }`}>
                                                                {details.complexity}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                            );
                                        })}
                                    </tr>

                                    {/* Row 5: Call to Action */}
                                    <tr>
                                        <td className="p-6 bg-gray-50/30 sticky left-0 z-10 backdrop-blur-sm"></td>
                                        {selectedSchemes.map(scheme => (
                                            <td key={scheme.id} className="p-6 align-top">
                                                <Link href={`/schemes/${scheme.id}`}>
                                                    <button className="w-full py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transition-colors shadow-lg shadow-gray-200">
                                                        Apply Now
                                                    </button>
                                                </Link>
                                            </td>
                                        ))}
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
