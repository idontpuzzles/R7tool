import React, { useState } from 'react';

export default function SOWOutput({ sow, templates, locationOutputs = [] }) {
    const [copiedIndex, setCopiedIndex] = useState(null);

    const handleCopyLocation = async (content, index) => {
        try {
            await navigator.clipboard.writeText(content);
            setCopiedIndex(index);
            setTimeout(() => setCopiedIndex(null), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    if (!sow && !templates) return null;

    return (
        <div className="mt-8 space-y-8">
            {sow && (
                <div id="templateOutput">
                    <div className="flex justify-between items-center mb-3">
                        <h2 className="text-xl font-bold text-text-main">
                            Configuration Summary
                        </h2>
                    </div>

                    {/* Per-location copy buttons */}
                    {locationOutputs.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-3">
                            {locationOutputs.map((loc, idx) => (
                                <button
                                    key={loc.locationIndex}
                                    onClick={() => handleCopyLocation(loc.content, idx)}
                                    className={`px-3 py-1.5 text-xs font-medium rounded shadow-sm btn-hover ${copiedIndex === idx
                                        ? 'gradient-success text-white'
                                        : 'gradient-secondary text-white'
                                        }`}
                                >
                                    {copiedIndex === idx ? (
                                        <span className="flex items-center gap-1">
                                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                            </svg>
                                            Copied!
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-1">
                                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                            </svg>
                                            Copy {loc.clli}
                                        </span>
                                    )}
                                </button>
                            ))}
                        </div>
                    )}

                    <pre className="p-6 bg-gray-900 border border-gray-700 text-gray-300 rounded-lg overflow-x-auto whitespace-pre-wrap font-mono text-sm leading-relaxed custom-scrollbar" style={{ boxShadow: 'inset 0 4px 8px rgba(0,0,0,0.5)' }}>
                        {sow}
                    </pre>
                </div>
            )}
            {templates && (
                <div id="pathTemplatesOutput">
                    <h3 className="text-lg font-bold text-text-main mb-3 flex items-center">
                        Functional Channel Path Templates
                    </h3>
                    <pre className="p-6 bg-gray-900 border border-gray-700 text-gray-300 rounded-lg overflow-x-auto whitespace-pre-wrap font-mono text-sm leading-relaxed custom-scrollbar" style={{ boxShadow: 'inset 0 4px 8px rgba(0,0,0,0.5)' }}>
                        {templates}
                    </pre>
                </div>
            )}
        </div>
    );
}
