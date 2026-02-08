'use client';

import { useParams } from 'next/navigation';
import schemesData from '@/data/schemes.json';
import Link from 'next/link';
import { Check, ShieldCheck, AlertTriangle, Users, History, Share2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';

// Dynamic import to prevent hydration issues with countdown
const Countdown = dynamic(() => import('@/components/Countdown'), { ssr: false });

export default function SchemeDetailPage() {
    const params = useParams();
    const scheme = schemesData.find(s => s.id === params.id);
    const [feedbackGiven, setFeedbackGiven] = useState(false);

    // Mock User Profile for Explainability
    // In a real app, this comes from context
    const mockUser = {
        income: 300000,
        age: 24,
        state: 'West Bengal'
    };

    if (!scheme) {
        return (
            <div className="container mx-auto py-20 text-center">
                <h1 className="text-3xl font-bold mb-4">Scheme Not Found</h1>
                <Link href="/schemes" className="text-blue-600 hover:underline">← Back to Feed</Link>
            </div>
        );
    }

    // Explainability Logic
    const explainability = [
        { label: 'Income Criteria', value: `Max ₹${(scheme.incomeLimit / 1000).toFixed(0)}k`, status: mockUser.income <= scheme.incomeLimit ? 'pass' : 'fail' },
        { label: 'Age Requirement', value: `Min ${scheme.ageMin} years`, status: mockUser.age >= scheme.ageMin ? 'pass' : 'fail' },
        { label: 'Location Match', value: scheme.region === 'All India' ? 'National' : scheme.region, status: (scheme.region === 'All India' || scheme.region === mockUser.state) ? 'pass' : 'fail' }
    ];

    const overallStatus = explainability.every(e => e.status === 'pass');

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Breadcrumb */}
            <nav className="text-sm text-gray-500 mb-6 flex justify-between items-center">
                <div>
                    <Link href="/schemes" className="hover:text-blue-600">Schemes</Link> / <span className="text-gray-900 font-medium">{scheme.title}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                    <History size={14} /> Last updated: {new Date().toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })} • v3.0.1
                </div>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Header Card */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 relative overflow-hidden">
                        {/* Verification Badge */}
                        <div className="absolute top-0 right-0 p-4">
                            <div className="flex items-center gap-1 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-200">
                                <ShieldCheck size={14} /> Official Data
                            </div>
                        </div>

                        <div className="flex gap-2 items-center mb-4">
                            <span className="bg-blue-50 text-blue-700 text-xs font-bold px-2 py-1 rounded-md uppercase">{scheme.category}</span>
                            <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2 py-1 rounded-md uppercase">{scheme.region}</span>
                        </div>

                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">{scheme.title}</h1>

                        <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                            {scheme.description}
                        </p>

                        <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                            <button className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
                                <Share2 size={16} /> Share
                            </button>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <span className="flex -space-x-2">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white"></div>
                                    ))}
                                </span>
                                <span>1.2k applied recently</span>
                            </div>
                        </div>
                    </div>

                    {/* Explainability Engine */}
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
                        <h3 className="text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
                            🤖 Why you {overallStatus ? 'qualify' : 'might not qualify'}
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {explainability.map((item, idx) => (
                                <div key={idx} className="bg-white/80 p-4 rounded-xl border border-blue-100 backdrop-blur-sm">
                                    <div className="flex justify-between items-start mb-1">
                                        <span className="text-xs text-gray-500 uppercase font-semibold">{item.label}</span>
                                        {item.status === 'pass'
                                            ? <Check size={16} className="text-green-500" />
                                            : <AlertTriangle size={16} className="text-orange-500" />
                                        }
                                    </div>
                                    <div className="font-bold text-gray-900">{item.value}</div>
                                    <div className={`text-xs mt-1 ${item.status === 'pass' ? 'text-green-600' : 'text-orange-600'}`}>
                                        {item.status === 'pass' ? 'Matches Profile' : 'Check Eligibility'}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                        <h3 className="text-xl font-bold mb-4">Key Benefits</h3>
                        <ul className="space-y-3 mb-8">
                            {scheme.benefits?.map((benefit, idx) => (
                                <li key={idx} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                                    <span className="text-white bg-green-500 rounded-full p-0.5 mt-0.5"><Check size={12} /></span>
                                    <span className="text-gray-700">{benefit}</span>
                                </li>
                            )) || (
                                    <li className="text-gray-500 italic">Detailed benefits list available in official brochure.</li>
                                )}
                        </ul>
                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                        <h3 className="text-xl font-bold mb-6">How to Apply</h3>
                        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-[.is-active]:bg-blue-500 text-slate-500 group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                    1
                                </div>
                                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded border border-slate-200 shadow-sm bg-white">
                                    <div className="flex items-center justify-between space-x-2 mb-1">
                                        <div className="font-bold text-slate-900">Check Eligibility</div>
                                    </div>
                                    <div className="text-slate-500">Ensure you meet all criteria listed above. Keep your documents ready.</div>
                                </div>
                            </div>
                            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-[.is-active]:bg-blue-500 text-slate-500 group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                    2
                                </div>
                                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded border border-slate-200 shadow-sm bg-white">
                                    <div className="flex items-center justify-between space-x-2 mb-1">
                                        <div className="font-bold text-slate-900">Visit Official Portal</div>
                                    </div>
                                    <div className="text-slate-500">Click the 'Apply' button to go to the official government website.</div>
                                </div>
                            </div>
                            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-[.is-active]:bg-blue-500 text-slate-500 group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                    3
                                </div>
                                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded border border-slate-200 shadow-sm bg-white">
                                    <div className="flex items-center justify-between space-x-2 mb-1">
                                        <div className="font-bold text-slate-900">Submit Application</div>
                                    </div>
                                    <div className="text-slate-500">Fill the form, upload documents, and note down your Application ID.</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                        <h3 className="text-xl font-bold mb-4">Frequently Asked Questions</h3>
                        <div className="space-y-4">
                            <details className="group border-b border-gray-100 pb-4 last:border-0">
                                <summary className="flex justify-between items-center font-medium cursor-pointer list-none text-gray-800 hover:text-blue-600">
                                    <span>Is there an application fee?</span>
                                    <span className="transition group-open:rotate-180">
                                        <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                                    </span>
                                </summary>
                                <p className="text-gray-500 mt-3 group-open:animate-fadeIn">
                                    No, this scheme is completely free to apply. Beware of agents asking for money.
                                </p>
                            </details>
                            <details className="group border-b border-gray-100 pb-4 last:border-0">
                                <summary className="flex justify-between items-center font-medium cursor-pointer list-none text-gray-800 hover:text-blue-600">
                                    <span>Can I apply if I am from another state?</span>
                                    <span className="transition group-open:rotate-180">
                                        <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                                    </span>
                                </summary>
                                <p className="text-gray-500 mt-3 group-open:animate-fadeIn">
                                    {scheme.region === 'All India' ? 'Yes, this is a central government scheme open to all Indian citizens.' : `No, this scheme is specifically for residents of ${scheme.region} only.`}
                                </p>
                            </details>
                            <details className="group border-b border-gray-100 pb-4 last:border-0">
                                <summary className="flex justify-between items-center font-medium cursor-pointer list-none text-gray-800 hover:text-blue-600">
                                    <span>How can I track my application status?</span>
                                    <span className="transition group-open:rotate-180">
                                        <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                                    </span>
                                </summary>
                                <p className="text-gray-500 mt-3 group-open:animate-fadeIn">
                                    You can track status on the official portal using the Application ID generated after submission.
                                </p>
                            </details>
                        </div>
                    </div>

                    {/* Crowd Verification Section */}
                    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-white rounded-full shadow-sm">
                                <Users size={24} className="text-blue-600" />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-gray-900">Crowd-Verified Accuracy</h4>
                                <p className="text-sm text-gray-500 mb-3">Is this information up to date? Help your community.</p>

                                {!feedbackGiven ? (
                                    <div className="flex gap-2">
                                        <button onClick={() => setFeedbackGiven(true)} className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium hover:bg-green-50 hover:text-green-700 hover:border-green-200 transition-colors">
                                            ✅ Verified
                                        </button>
                                        <button onClick={() => setFeedbackGiven(true)} className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium hover:bg-red-50 hover:text-red-700 hover:border-red-200 transition-colors">
                                            ⚠️ Report Issue
                                        </button>
                                    </div>
                                ) : (
                                    <div className="text-sm text-green-700 font-medium bg-green-50 inline-block px-3 py-1 rounded-md animate-fade-in">
                                        Thanks for your feedback! You earned +5 Trust Points.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                </div>

                {/* Sidebar / Actions */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-2xl shadow-xl shadow-blue-100/50 border border-gray-100 p-6 sticky top-24">

                        {/* Smart Deadline System */}
                        <div className="text-center mb-8 bg-red-50/50 p-4 rounded-xl border border-red-100">
                            <div className="text-xs font-bold text-red-500 uppercase tracking-widest mb-2">Application Deadline</div>
                            <div className="mb-4">
                                <Countdown targetDate={scheme.deadline} />
                            </div>
                            <div className="text-xs text-gray-400">
                                {new Date(scheme.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                            </div>
                        </div>

                        <button className="btn btn-primary w-full py-4 text-lg mb-3 shadow-lg shadow-blue-200 hover:shadow-blue-300 transform hover:-translate-y-1 transition-all">
                            Apply via Official Portal ↗
                        </button>

                        <Link href="/docs" className="btn btn-secondary w-full py-3 mb-6 text-center block bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-700">
                            Check Document Readiness
                        </Link>

                        <div className="border-t border-gray-100 pt-6">
                            <h4 className="font-bold text-sm mb-3 text-gray-900">Required Documents</h4>
                            <ul className="space-y-3 text-sm text-gray-600">
                                <li className="flex items-center gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span> Aadhaar Card
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span> Income Certificate
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span> Bank Passbook
                                </li>
                            </ul>
                        </div>

                        <div className="mt-6 pt-6 border-t border-gray-100 text-center">
                            <button className="text-xs text-gray-400 hover:text-gray-600 underline">Report an issue with this scheme info</button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
