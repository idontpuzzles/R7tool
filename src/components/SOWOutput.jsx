import React from 'react';

export default function SOWOutput({ sow, templates }) {
    if (!sow && !templates) return null;

    return (
        <div className="mt-8 space-y-8">
            {sow && (
                <div id="templateOutput">
                    <h2 className="text-xl font-bold text-white mb-3 flex items-center">
                        Configuration Summary
                    </h2>
                    <pre className="p-6 bg-gray-900 border border-gray-700 text-gray-300 rounded-lg shadow-inner overflow-x-auto whitespace-pre-wrap font-mono text-sm leading-relaxed custom-scrollbar">
                        {sow}
                    </pre>
                </div>
            )}
            {templates && (
                <div id="pathTemplatesOutput">
                    <h3 className="text-lg font-bold text-white mb-3 flex items-center">
                        Functional Channel Path Templates
                    </h3>
                    <pre className="p-6 bg-gray-900 border border-gray-700 text-gray-300 rounded-lg shadow-inner overflow-x-auto whitespace-pre-wrap font-mono text-sm leading-relaxed custom-scrollbar">
                        {templates}
                    </pre>
                </div>
            )}
        </div>
    );
}
