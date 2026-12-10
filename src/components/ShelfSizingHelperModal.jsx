import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { SHELF_BUILD_SPECS } from '../data/shelfCatalog';
import { recommendShelfFromAnswers } from '../utils/shelfBomEngine';

const SIZE_LABELS = {
    '1HU': '1HU Active (Slots 1-2)',
    '1HU-PASSIVE': '1HU Passive (Slots 1-4)',
    '3HU': '3HU (Slots 1-4)',
    '7HU': '7HU (Slots 3-18)',
    '9HU': '9HU (Slots 3-18)',
    '12HU': '12HU (Slots 1-20)'
};

function ShelfSizingHelperDialog({ onClose, onApply }) {
    const [need, setNeed] = useState('F7_100G');
    const [growth100g, setGrowth100g] = useState(4);
    const [power, setPower] = useState('DC');

    const recommendation = recommendShelfFromAnswers({ need, growth100g, power });
    const spec = SHELF_BUILD_SPECS[recommendation.size];
    const sizeLabel = SIZE_LABELS[recommendation.size] || recommendation.size;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-modal="true" role="dialog">
            <div className="flex items-center justify-center min-h-screen px-4 py-6">
                <div className="fixed inset-0 bg-black/75 transition-opacity" onClick={onClose} />

                <div
                    className="relative z-10 bg-surface rounded-lg shadow-xl border border-border w-full max-w-md overflow-hidden modal-enter"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                        <h3 className="text-lg font-bold text-text-main">Shelf Sizing Helper</h3>
                        <button
                            type="button"
                            onClick={onClose}
                            className="text-text-dim hover:text-text-main font-bold text-sm px-2 py-1 rounded"
                        >
                            ✕
                        </button>
                    </div>

                    <div className="p-5 space-y-4 text-sm">
                        <div>
                            <label className="block text-xs font-semibold text-text-dim uppercase tracking-wider mb-1">
                                1. Traffic / Service Need
                            </label>
                            <select
                                value={need}
                                onChange={(e) => setNeed(e.target.value)}
                                className="form-input"
                            >
                                <option value="F7_SMALL">Small F7 Site (1-2 Slots)</option>
                                <option value="F7_GENERAL">General F7 (&le;16 Slots, 10G/2.7G)</option>
                                <option value="F7_100G">100G / 40G / 16G FC / Protected 100G</option>
                                <option value="F8_CUSTOMER">Customer / Metro-Pop F8 (&le;4 High-Density)</option>
                                <option value="F8_GATEWAY">Gateway / A-Node F8 (&le;20 High-Density)</option>
                                <option value="PASSIVE">Passive Protection Modules (2PM/SM / 2PM/MM)</option>
                            </select>
                        </div>

                        {(need === 'F7_100G' || need === 'F7_SMALL') && (
                            <div>
                                <label className="block text-xs font-semibold text-text-dim uppercase tracking-wider mb-1">
                                    2. Expected 100G Cards Within 2-3 Years:{' '}
                                    <span className="font-mono text-text-main">{growth100g}</span>
                                </label>
                                <input
                                    type="range"
                                    min="1"
                                    max="8"
                                    value={growth100g}
                                    onChange={(e) => setGrowth100g(parseInt(e.target.value, 10))}
                                    className="w-full accent-[#FB8429]"
                                />
                                <p className="text-xs text-text-dim mt-1">
                                    Forecasting &gt;2 100G cards upgrades recommendation from 1HU Active to 9HU.
                                </p>
                            </div>
                        )}

                        {need !== 'PASSIVE' && (
                            <div>
                                <label className="block text-xs font-semibold text-text-dim uppercase tracking-wider mb-1">
                                    {need === 'F7_100G' || need === 'F7_SMALL' ? '3. Site Power Feed' : '2. Site Power Feed'}
                                </label>
                                <select
                                    value={power}
                                    onChange={(e) => setPower(e.target.value)}
                                    className="form-input"
                                >
                                    <option value="DC">DC (-48V Standard)</option>
                                    <option value="AC">AC</option>
                                </select>
                            </div>
                        )}

                        <div className="p-3 rounded-md border border-brand-primary/50 bg-brand-primary/10">
                            <div className="text-xs font-medium text-text-dim">Recommended Shelf:</div>
                            <div className="text-base font-bold text-text-main mt-0.5">
                                {sizeLabel} — {spec?.model}
                            </div>
                        </div>
                    </div>

                    <div className="px-5 py-3 bg-surface-dim border-t border-border flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-xs font-semibold border border-border rounded text-text-main hover:bg-surface transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            onClick={() => onApply(recommendation)}
                            className="px-4 py-2 text-xs font-semibold rounded bg-brand-secondary text-white hover:opacity-90 transition-opacity"
                        >
                            Apply to Shelf
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function ShelfSizingHelperModal({ isOpen, onClose, onApply }) {
    if (!isOpen) return null;
    return createPortal(<ShelfSizingHelperDialog onClose={onClose} onApply={onApply} />, document.body);
}
