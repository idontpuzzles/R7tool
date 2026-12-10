import React, { useState } from 'react';

function formatMoney(value) {
    if (value == null || Number.isNaN(value)) return 'TBD';
    return '$' + value.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

export default function BOMSummary({ bomSummary, includeTax = true, onToggleTax, onExportBOM }) {
    const [isExpanded, setIsExpanded] = useState(true);

    if (!bomSummary || !bomSummary.sortedKeys || bomSummary.sortedKeys.length === 0) {
        return null;
    }

    const {
        bomTally,
        sortedKeys,
        locationHeaders,
        locationsWithParts,
        subtotal,
        hasTbd,
        blockingNotices = [],
        reviewNotices = []
    } = bomSummary;

    const showLocationCols = locationsWithParts.length > 1;
    const taxAmount = includeTax ? subtotal * 0.095 : 0;
    const estimatedTotal = subtotal + taxAmount;

    return (
        <div className="mt-8 card space-y-4">
            {/* Header Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 border-b border-border pb-3">
                <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-xl font-bold text-text-main">Bill of Materials (BOM)</h2>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-brand-secondary text-white">
                        {sortedKeys.length} {sortedKeys.length === 1 ? 'item' : 'items'}
                    </span>
                    <button
                        type="button"
                        onClick={() => setIsExpanded(prev => !prev)}
                        className="text-xs font-semibold text-brand-link hover:underline cursor-pointer"
                    >
                        {isExpanded ? 'Collapse ▲' : 'Expand ▾'}
                    </button>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                    <label className="flex items-center gap-2 text-xs font-semibold text-text-main cursor-pointer">
                        <input
                            type="checkbox"
                            checked={includeTax}
                            onChange={(e) => onToggleTax?.(e.target.checked)}
                            className="h-4 w-4 accent-[#FB8429] rounded border-gray-500"
                        />
                        <span>Include 9.5% Tax &amp; Shipping</span>
                    </label>
                    <button
                        type="button"
                        onClick={onExportBOM}
                        className="btn-primary text-sm py-1.5 px-4"
                    >
                        Export BOM (.xlsx)
                    </button>
                </div>
            </div>

            {/* Inline Validation Strip */}
            {(blockingNotices.length > 0 || reviewNotices.length > 0) && (
                <div className="space-y-2">
                    {blockingNotices.length > 0 && (
                        <div className="p-3 rounded-md border border-red-500/60 bg-red-500/10 text-red-700 dark:text-red-300 text-xs space-y-1">
                            <div className="font-bold uppercase tracking-wide">Blocking Issues (Must Resolve Before Export):</div>
                            {blockingNotices.map((msg, idx) => (
                                <div key={idx}>• {msg}</div>
                            ))}
                        </div>
                    )}
                    {reviewNotices.length > 0 && (
                        <div className="p-3 rounded-md border border-amber-500/60 bg-amber-500/10 text-amber-800 dark:text-amber-300 text-xs space-y-1">
                            <div className="font-bold uppercase tracking-wide">Items Flagged for Engineering / Commercial Review:</div>
                            {reviewNotices.map((msg, idx) => (
                                <div key={idx}>• {msg}</div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* BOM Table */}
            {isExpanded && (
                <div className="overflow-x-auto rounded-md border border-border">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead>
                            <tr className="bg-surface-dim text-text-main border-b border-border">
                                <th className="px-3 py-2.5 font-semibold whitespace-nowrap">Category</th>
                                <th className="px-3 py-2.5 font-semibold">Component Name</th>
                                <th className="px-3 py-2.5 font-semibold whitespace-nowrap">Part Number</th>
                                <th className="px-3 py-2.5 font-semibold whitespace-nowrap">Lumen SAP#</th>
                                {showLocationCols && locationsWithParts.map(locIdx => (
                                    <th key={locIdx} className="px-3 py-2.5 font-semibold text-center whitespace-nowrap">
                                        {locationHeaders[locIdx - 1]}
                                    </th>
                                ))}
                                <th className="px-3 py-2.5 font-semibold text-right whitespace-nowrap">Total Qty</th>
                                <th className="px-3 py-2.5 font-semibold text-right whitespace-nowrap">Item Price</th>
                                <th className="px-3 py-2.5 font-semibold text-right whitespace-nowrap">Total Price</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {sortedKeys.map((key) => {
                                const entry = bomTally[key];
                                const totalQty = locationsWithParts.reduce(
                                    (sum, locIdx) => sum + (entry.locations[locIdx] || 0),
                                    0
                                );
                                const isTbdPrice = entry.part.price == null;
                                const lineTotal = isTbdPrice ? null : totalQty * entry.part.price;
                                const isZeroLegacy = !isTbdPrice && (entry.part.priceStatus === 'ZERO_UNPRICED' || entry.part.price === 0);

                                return (
                                    <tr key={key} className="hover:bg-surface-dim/50 transition-colors">
                                        <td className="px-3 py-2 text-text-dim whitespace-nowrap">{entry.part.category}</td>
                                        <td className="px-3 py-2 font-mono font-semibold text-text-main">
                                            <span>{key}</span>
                                            {entry.part.installLocation && (
                                                <span className="ml-2 inline-block px-1.5 py-0.5 text-[11px] font-sans font-bold rounded bg-sky-600 text-white">
                                                    Install in {entry.part.installLocation}
                                                </span>
                                            )}
                                            {isZeroLegacy && (
                                                <span className="ml-2 inline-block px-1.5 py-0.5 text-[11px] font-sans font-bold rounded bg-amber-600 text-white">
                                                    $0 Legacy
                                                </span>
                                            )}
                                            {isTbdPrice && (
                                                <span className="ml-2 inline-block px-1.5 py-0.5 text-[11px] font-sans font-bold rounded bg-red-600 text-white">
                                                    TBD
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-3 py-2 font-mono text-text-dim whitespace-nowrap">
                                            {String(entry.part.partNumber ?? 'TBD')}
                                        </td>
                                        <td className="px-3 py-2 font-mono text-text-dim whitespace-nowrap">
                                            {String(entry.part.sap ?? 'TBD')}
                                        </td>
                                        {showLocationCols && locationsWithParts.map(locIdx => (
                                            <td key={locIdx} className="px-3 py-2 font-mono text-center text-text-main">
                                                {entry.locations[locIdx] || '—'}
                                            </td>
                                        ))}
                                        <td className="px-3 py-2 font-mono font-bold text-right text-text-main">
                                            {totalQty}
                                        </td>
                                        <td className="px-3 py-2 font-mono text-right text-text-main whitespace-nowrap">
                                            {formatMoney(entry.part.price)}
                                        </td>
                                        <td className="px-3 py-2 font-mono font-bold text-right text-text-main whitespace-nowrap">
                                            {formatMoney(lineTotal)}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Footer Summary Totals */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-3 border-t border-border text-sm">
                <span className="text-xs text-text-dim">
                    Hardware estimates use loaded R7 BOM / ADVA R7 specification unit pricing{hasTbd ? ' (TBD lines excluded from sum)' : ''}.
                </span>
                <div className="flex flex-wrap items-center gap-5 font-mono">
                    <div className="text-text-dim">
                        Subtotal: <span className="font-bold text-text-main">{formatMoney(subtotal)}</span>
                    </div>
                    {includeTax && (
                        <div className="text-text-dim">
                            Tax &amp; Shipping (9.5%): <span className="font-bold text-text-main">{formatMoney(taxAmount)}</span>
                        </div>
                    )}
                    <div className="text-base font-bold text-text-main">
                        Estimated Total: <span className="text-brand-primary">{formatMoney(estimatedTotal)}</span>
                        {hasTbd && <span className="ml-1.5 text-xs font-sans font-semibold text-amber-600 dark:text-amber-400">(+TBD items)</span>}
                    </div>
                </div>
            </div>
        </div>
    );
}
