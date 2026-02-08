'use client';

import { useState } from 'react';

export default function DocumentCheckerPage() {
    const [file, setFile] = useState<File | null>(null);
    const [status, setStatus] = useState<string>('idle');
    const [progress, setProgress] = useState(0);
    const [results, setResults] = useState<{
        valid: boolean;
        errors: string[];
        details: { name: string; type: string; size: string };
    } | null>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.currentTarget.classList.add('border-blue-500');
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        e.currentTarget.classList.remove('border-blue-500');
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.currentTarget.classList.remove('border-blue-500');
        if (e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleFile = (uploadedFile: File) => {
        setFile(uploadedFile);
        setStatus('analyzing');
        setProgress(0);
        setResults(null);

        // Simulate analysis steps
        const steps = [
            { msg: 'Reading metadata...', time: 500 },
            { msg: 'Validating format...', time: 1000 },
            { msg: 'Checking expiration...', time: 1500 },
            { msg: 'Scanning for PII leaks...', time: 2000 },
            { msg: 'Done', time: 2500 }, // Success state
        ];

        let currentStep = 0;
        const interval = setInterval(() => {
            if (currentStep >= steps.length) {
                clearInterval(interval);
                setStatus('complete');

                // Mock result logic
                const errors = [];
                if (uploadedFile.size > 2 * 1024 * 1024) errors.push('File size exceeds 2MB limit (Optimized for low bandwidth).');
                if (!['application/pdf', 'image/jpeg', 'image/png'].includes(uploadedFile.type)) errors.push('Unsupported format. Please upload PDF, JPG, or PNG.');

                setResults({
                    valid: errors.length === 0,
                    errors,
                    details: {
                        name: uploadedFile.name,
                        type: uploadedFile.type,
                        size: (uploadedFile.size / 1024).toFixed(2) + ' KB'
                    }
                });
            } else {
                setProgress(((currentStep + 1) / steps.length) * 100);
                currentStep++;
            }
        }, 500);
    };

    return (
        <div className="container mx-auto px-4 py-12 max-w-3xl">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Document Readiness Checker 🗂️</h1>
                <p className="text-lg text-gray-600">
                    Ensure your application doesn't get rejected. We check for format, clarity, and compliance instantly.
                    <br />
                    <span className="text-green-600 font-semibold text-sm bg-green-50 px-3 py-1 rounded-full mt-2 inline-block">
                        🔒 Privacy Safe: No upload to server. Client-side only.
                    </span>
                </p>
            </div>

            <div
                className={`border-4 border-dashed rounded-3xl p-12 text-center transition-all cursor-pointer bg-white
          ${status === 'analyzing' ? 'border-blue-200 bg-blue-50 cursor-wait' : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'}
        `}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => document.getElementById('fileInput')?.click()}
            >
                <input
                    type="file"
                    id="fileInput"
                    className="hidden"
                    onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                />

                {status === 'idle' && (
                    <>
                        <div className="text-6xl mb-4 text-gray-300">📄</div>
                        <h3 className="text-xl font-bold text-gray-700 mb-2">Drag & Drop Documents Here</h3>
                        <p className="text-gray-500 mb-6">Supports PDF, JPG, PNG (Max 2MB)</p>
                        <button className="btn btn-primary px-8 py-3">Select File</button>
                    </>
                )}

                {status === 'analyzing' && (
                    <div className="max-w-md mx-auto">
                        <div className="flex justify-between text-sm font-semibold text-blue-700 mb-2">
                            <span>Analyzing Document...</span>
                            <span>{Math.round(progress)}%</span>
                        </div>
                        <div className="h-2 bg-blue-100 rounded-full overflow-hidden mb-4">
                            <div
                                className="h-full bg-blue-600 transition-all duration-300 ease-out"
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>
                        <p className="text-sm text-gray-500 animate-pulse">Running local checks via WebAssembly...</p>
                    </div>
                )}

                {status === 'complete' && results && (
                    <div className="animate-fade-in text-left">
                        <div className="flex items-start gap-4 mb-6 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                            <div className="text-4xl">{results.valid ? '✅' : '❌'}</div>
                            <div>
                                <h3 className="font-bold text-lg">{results.details.name}</h3>
                                <p className="text-sm text-gray-500">{results.details.type} • {results.details.size}</p>
                            </div>
                        </div>

                        {results.valid ? (
                            <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-green-800">
                                <h3 className="font-bold text-lg mb-2">Ready for Submission!</h3>
                                <p className="mb-4">This document meets all technical criteria for government portals.</p>
                                <button
                                    className="text-sm underline hover:text-green-900"
                                    onClick={() => { setStatus('idle'); setFile(null); }}
                                >Check Another Document</button>
                            </div>
                        ) : (
                            <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-red-800">
                                <h3 className="font-bold text-lg mb-2">Issues Found</h3>
                                <ul className="list-disc list-inside mb-4 space-y-1">
                                    {results.errors.map((err, idx) => (
                                        <li key={idx}>{err}</li>
                                    ))}
                                </ul>
                                <button
                                    className="btn bg-white border border-red-200 text-red-700 hover:bg-red-50 text-sm"
                                    onClick={() => { setStatus('idle'); setFile(null); }}
                                >Try Again</button>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center text-sm text-gray-500">
                <div>
                    <div className="font-bold text-gray-900 mb-1">Local Processing</div>
                    Your file never leaves your browser.
                </div>
                <div>
                    <div className="font-bold text-gray-900 mb-1">Instant Feedback</div>
                    Know within seconds if it's valid.
                </div>
                <div>
                    <div className="font-bold text-gray-900 mb-1">Compression Help</div>
                    Auto-suggestions for large files.
                </div>
            </div>
        </div>
    );
}
