import React, { useState, useEffect } from 'react';
import {
    bomDatabase, twoSlotCards, cardPortDefinitions,
    networkOpticOptions, clientOpticOptions, shelfDefinitions,
    powerDraw, cardNotes, channels, gigeNetworkOptics
} from '../data/r7Data';
import clsx from 'clsx';

export default function SlotConfigModal({ isOpen, onClose, shelfSize, slotId, currentConfig, onSave, onClear }) {
    if (!isOpen) return null;

    const [cardType, setCardType] = useState('');
    // State to match legacy structure: optics array, plus specific fields
    const [optics, setOptics] = useState([]);
    const [numClientOptics, setNumClientOptics] = useState('10'); // 10TCE
    const [clientOptic, setClientOptic] = useState(''); // 10TCE shared
    const [hdClientOptics, setHdClientOptics] = useState(new Array(5).fill('')); // MA-B5LT
    const [isDecom, setIsDecom] = useState(false);
    const [isOpticsOnly, setIsOpticsOnly] = useState(false);
    const [cardMode, setCardMode] = useState('2TRANS'); // For 2TWCC: 2TRANS or MUXW

    // Initialize
    useEffect(() => {
        if (isOpen) {
            setCardType(currentConfig?.cardType || '');
            setOptics(currentConfig?.optics || []);
            setNumClientOptics(currentConfig?.numClientOptics || '10');
            setClientOptic(currentConfig?.clientOptic || '');
            setHdClientOptics(currentConfig?.hdClientOptics || new Array(5).fill(''));
            setIsDecom(currentConfig?.isDecom || false);
            setIsOpticsOnly(currentConfig?.isOpticsOnly || false);
            setCardMode(currentConfig?.cardMode || '2TRANS');
        }
    }, [isOpen, currentConfig]);

    const handleCardChange = (e) => {
        setCardType(e.target.value);
        setOptics([]);
        setNumClientOptics('10');
        setClientOptic('');
        setHdClientOptics(new Array(5).fill(''));
        setIsDecom(false);
        setIsOpticsOnly(false);
        setCardMode('2TRANS');
    };

    const handleSave = () => {
        onSave({
            cardType,
            optics,
            isDecom,
            isOpticsOnly,
            // special fields
            numClientOptics: cardType === '10TCE-PCN-16GU+100G' ? numClientOptics : undefined,
            clientOptic: cardType === '10TCE-PCN-16GU+100G' ? clientOptic : undefined,
            hdClientOptics: cardType === 'MA-B5LT' ? hdClientOptics : undefined,
            cardMode: cardType === '2TWCC-PCN-2G7U' ? cardMode : undefined,
        });
    };

    const updateOptic = (index, field, value) => {
        const newOptics = [...optics];
        if (!newOptics[index]) newOptics[index] = {};
        newOptics[index][field] = value;

        // Auto-fill channel for GIGE network optic
        if (isGIGE && field === 'networkOptic') {
            // Extract suffix e.g. "SFP...#D02" -> "D02"
            const parts = value.split('#');
            if (parts.length > 1) {
                const suffix = parts[1]; // "D02", "DC1" etc
                // Search in channels
                const foundChannel = channels.find(ch => ch.includes(`-${suffix}-`));
                if (foundChannel) {
                    newOptics[index]['channel'] = foundChannel;
                }
            }
        }

        setOptics(newOptics);
    };

    const shelfDef = shelfDefinitions[shelfSize];
    const availableCards = Object.keys(bomDatabase).filter(key => {
        if (bomDatabase[key].category !== 'Card') return false;
        if (shelfDef?.disallowedCards?.includes(key)) return false;
        // 3HU legacy logic: allow ONLY MA-B5LT? 
        // In r7Data we handled this by putting ALL others in disallowed.
        return true;
    });

    const is10TCE = cardType === '10TCE-PCN-16GU+100G';
    const isMAB5LT = cardType === 'MA-B5LT';
    const isGIGE = cardType === '2TWCC-PCN-2G7U';

    // Helpers for select options
    const renderOptions = (items, placeholder) => (
        <>
            <option value="">{placeholder}</option>
            {items.map(i => <option key={i} value={i}>{i}</option>)}
        </>
    );

    const renderStandardForm = () => {
        const portDefs = cardPortDefinitions[cardType] || cardPortDefinitions['default'];

        return portDefs.map((port, idx) => {
            const data = optics[idx] || {};
            // Autofill slots
            const netSlot = port.net || '';
            const clientSlot = port.client || data.clientOpticSlot || '';

            // Allow override? Legacy uses disabled inputs for fixed ports.
            // We'll update state if empty
            // Actually, we should save these values.
            if (!data.networkOpticSlot && port.net) updateOptic(idx, 'networkOpticSlot', port.net);

            // Options
            const netOpts = isGIGE ? gigeNetworkOptics : (networkOpticOptions[cardType] || []);
            const cliOpts = clientOpticOptions[cardType] || [];

            return (
                <div key={idx} className="p-4 border border-border rounded-lg mb-4 bg-surface-dim bg-opacity-30">
                    <h4 className="text-sm font-bold text-text-main mb-2">{port.name}</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* 1. Network Optic Section Top (Optic + Slot) */}
                        {port.net && (
                            <>
                                <div>
                                    <label className="block text-xs font-medium text-text-dim mb-1">Network Optic</label>
                                    <select
                                        value={data.networkOptic || ''}
                                        onChange={(e) => updateOptic(idx, 'networkOptic', e.target.value)}
                                        className="form-input"
                                    >
                                        {renderOptions(netOpts, "Pick an optic")}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-text-dim mb-1">Net Port Slot</label>
                                    <input
                                        type="text"
                                        value={data.networkOpticSlot || port.net}
                                        onChange={(e) => updateOptic(idx, 'networkOpticSlot', e.target.value)}
                                        disabled={!!port.net}
                                        className="form-input"
                                    />
                                </div>
                            </>
                        )}

                        {/* 2. Client Optic Section (Optic + Slot) */}
                        {/* Show if it has client port OR distinct client optic needed? */}
                        {/* FIXED: Check if cliOpts exist, even if port logic was restrictive (2TWCC correction) */}
                        {(cliOpts.length > 0) && (
                            <>
                                <div>
                                    <label className="block text-xs font-medium text-text-dim mb-1">Client Optic</label>
                                    <select
                                        value={data.clientOptic || ''}
                                        onChange={(e) => updateOptic(idx, 'clientOptic', e.target.value)}
                                        className="form-input"
                                    >
                                        {renderOptions(cliOpts, "Pick an optic")}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-text-dim mb-1">Client Port Slot</label>
                                    <input
                                        type="text"
                                        value={data.clientOpticSlot || clientSlot}
                                        onChange={(e) => updateOptic(idx, 'clientOpticSlot', e.target.value)}
                                        disabled={!!port.client} // Keep disabled if strictly defined, else editable
                                        className="form-input"
                                    />
                                </div>
                            </>
                        )}

                        {/* 3. Network Extras (Channel + Filter Shelf) - Bottom */}
                        {port.net && (
                            <>
                                <div>
                                    <label className="block text-xs font-medium text-text-dim mb-1">Channel</label>
                                    <select
                                        value={data.channel || ''}
                                        onChange={(e) => updateOptic(idx, 'channel', e.target.value)}
                                        className="form-input disabled:opacity-70 disabled:bg-surface-dim disabled:cursor-not-allowed"
                                        disabled={isGIGE}
                                    >
                                        {renderOptions(channels, "Select Channel")}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-text-dim mb-1">Filter Shelf</label>
                                    <input
                                        type="text"
                                        value={data.filterShelf || ''}
                                        onChange={(e) => updateOptic(idx, 'filterShelf', e.target.value)}
                                        className="form-input"
                                    />
                                </div>
                            </>
                        )}
                    </div>
                </div>
            );
        });
    };

    const render10TCEForm = () => {
        const data = optics[0] || {};
        // 10TCE has 1 Network Port (N) and 10 Client Ports (C1-C10)
        // Legacy prompts for Net Optic, Net Slot, Channel, Filter Shelf.
        // And Client Optic Type (Common for all?)
        // And Number of Client Optics.

        // Ensure defaults
        if (!data.networkOpticSlot) updateOptic(0, 'networkOpticSlot', 'N');

        const netOpts = networkOpticOptions[cardType] || [];
        const cliOpts = clientOpticOptions[cardType] || [];

        return (
            <div className="space-y-4">
                <div className="p-4 border border-border rounded-lg bg-surface-dim bg-opacity-30 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2 font-bold text-sm text-text-main">Network Configuration</div>
                    <div>
                        <label className="block text-xs font-medium text-text-dim mb-1">Network Optic</label>
                        <select
                            value={data.networkOptic || ''}
                            onChange={(e) => updateOptic(0, 'networkOptic', e.target.value)}
                            className="form-input"
                        >
                            {renderOptions(netOpts, "Pick an optic")}
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-text-dim mb-1">Network Slot</label>
                        <input type="text" value={data.networkOpticSlot || 'N'} disabled className="form-input" />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-text-dim mb-1">Channel</label>
                        <select
                            value={data.channel || ''}
                            onChange={(e) => updateOptic(0, 'channel', e.target.value)}
                            className="form-input"
                        >
                            {renderOptions(channels, "Select Channel")}
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-text-dim mb-1">Filter Shelf</label>
                        <input
                            type="text"
                            value={data.filterShelf || ''}
                            onChange={(e) => updateOptic(0, 'filterShelf', e.target.value)}
                            className="form-input"
                        />
                    </div>
                </div>

                <div className="p-4 border border-border rounded-lg bg-surface-dim bg-opacity-30 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2 font-bold text-sm text-text-main">Client Configuration</div>
                    <div>
                        <label className="block text-xs font-medium text-text-dim mb-1">Client Optic Type</label>
                        <select
                            value={clientOptic}
                            onChange={(e) => setClientOptic(e.target.value)}
                            className="form-input"
                        >
                            {renderOptions(cliOpts, "Pick an optic")}
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-text-dim mb-1">Quantity (1-10)</label>
                        <input
                            type="number"
                            min="1" max="10"
                            value={numClientOptics}
                            onChange={(e) => setNumClientOptics(e.target.value)}
                            className="form-input"
                        />
                    </div>
                </div>
            </div>
        );
    };

    const renderMAB5LTForm = () => {
        const data = optics[0] || {};
        if (!data.networkOpticSlot) updateOptic(0, 'networkOpticSlot', 'N');

        const netOpts = networkOpticOptions[cardType] || [];
        const cliOpts = clientOpticOptions[cardType] || []; // For HD ports

        const ranges = ["C1-C4", "C5-C8", "C9-C12", "C13-C16", "C17-C20"];

        return (
            <div className="space-y-4">
                <div className="p-4 border border-border rounded-lg bg-surface-dim bg-opacity-30 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2 font-bold text-sm text-text-main">Network Configuration</div>
                    <div>
                        <label className="block text-xs font-medium text-text-dim mb-1">Network Optic</label>
                        <select
                            value={data.networkOptic || ''}
                            onChange={(e) => updateOptic(0, 'networkOptic', e.target.value)}
                            className="form-input"
                        >
                            {renderOptions(netOpts, "Pick an optic")}
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-text-dim mb-1">Network Slot</label>
                        <input type="text" value="N" disabled className="form-input" />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-text-dim mb-1">Channel</label>
                        <select
                            value={data.channel || ''}
                            onChange={(e) => updateOptic(0, 'channel', e.target.value)}
                            className="form-input"
                        >
                            {renderOptions(channels, "Select Channel")}
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-text-dim mb-1">Filter Shelf</label>
                        <input
                            type="text"
                            value={data.filterShelf || ''}
                            onChange={(e) => updateOptic(0, 'filterShelf', e.target.value)}
                            className="form-input"
                        />
                    </div>
                </div>

                <div className="p-4 border border-border rounded-lg bg-surface-dim bg-opacity-30">
                    <div className="font-bold text-sm mb-2 text-text-main">Client Configuration (QSFP28)</div>
                    {ranges.map((range, idx) => (
                        <div key={idx} className="flex items-center space-x-2 mb-2">
                            <span className="w-20 text-xs font-medium text-text-dim">{range}</span>
                            <select
                                value={hdClientOptics[idx] || ''}
                                onChange={(e) => {
                                    const newHd = [...hdClientOptics];
                                    newHd[idx] = e.target.value;
                                    setHdClientOptics(newHd);
                                }}
                                className="form-input flex-1"
                            >
                                <option value="">-- No Optic --</option>
                                {cliOpts.map(o => <option key={o} value={o}>{o}</option>)}
                            </select>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-modal="true" role="dialog">
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                <div className="fixed inset-0 bg-black/75 transition-opacity" onClick={onClose} aria-hidden="true"></div>
                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                <div className="inline-block align-bottom bg-surface rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full border border-gray-600">
                    <div className="bg-brand-dark px-4 pt-5 pb-4 sm:p-6 sm:pb-4 border-b border-gray-700">
                        <div className="flex justify-between items-center">
                            <h3 className="text-xl leading-6 font-semibold text-white">
                                Configure Slot {slotId} <span className="text-gray-400 font-normal">({shelfSize})</span>
                            </h3>
                            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                                <span className="sr-only">Close</span>
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <div className="px-4 py-5 sm:p-6">
                        <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
                            {/* Card Selection */}
                            <div className="mb-6 p-4 bg-surface-dim bg-opacity-30 rounded-lg border border-border">
                                <div className="flex justify-between items-center mb-2">
                                    <label className="block text-sm font-semibold text-text-main">Card Type</label>
                                    <div className="flex flex-col space-y-2">
                                        {cardType && (
                                            <>
                                                <div className="flex items-center">
                                                    <input
                                                        id="isOpticsOnly"
                                                        type="checkbox"
                                                        checked={isOpticsOnly}
                                                        onChange={e => setIsOpticsOnly(e.target.checked)}
                                                        className="h-4 w-4 text-brand-primary focus:ring-brand-primary border-gray-500 rounded bg-input-bg"
                                                    />
                                                    <label htmlFor="isOpticsOnly" className="ml-2 block text-sm font-semibold text-text-main">
                                                        Optics Only (Existing Card)
                                                    </label>
                                                </div>
                                                <div className="flex items-center">
                                                    <input
                                                        id="isDecom"
                                                        type="checkbox"
                                                        checked={isDecom}
                                                        onChange={e => setIsDecom(e.target.checked)}
                                                        className="h-4 w-4 text-brand-warning focus:ring-brand-warning border-gray-500 rounded bg-input-bg"
                                                    />
                                                    <label htmlFor="isDecom" className="ml-2 block text-sm font-semibold text-text-main">
                                                        Decommission
                                                    </label>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>
                                <select
                                    value={cardType}
                                    onChange={handleCardChange}
                                    className="form-input"
                                >
                                    <option value="">-- Select Card --</option>
                                    {availableCards.map(c => (
                                        <option key={c} value={c}>{c}</option>
                                    ))}
                                </select>
                                {cardType && (
                                    <div className="mt-3 text-sm text-text-dim bg-surface-dim p-3 rounded-md border-l-4 border-brand-accent">
                                        <p className="font-medium text-text-main mb-1">Specifications</p>
                                        <p>{bomDatabase[cardType]?.description}</p>
                                        <div className="mt-2 flex items-center space-x-4">
                                            <span className="text-xs px-2 py-1 bg-brand-accent/10 text-text-dim rounded border border-brand-accent/20">
                                                Power: {powerDraw[cardType] || 'N/A'}
                                            </span>
                                            {isGIGE && (
                                                <div className="flex items-center space-x-2">
                                                    <span className="text-sm font-medium text-text-dim">Mode:</span>
                                                    <select
                                                        value={cardMode}
                                                        onChange={(e) => setCardMode(e.target.value)}
                                                        className="form-input !py-1 !px-2 !text-xs !w-auto"
                                                    >
                                                        <option value="2TRANS">2TRANS</option>
                                                        <option value="MUXW">MUXW</option>
                                                    </select>
                                                </div>
                                            )}
                                            {twoSlotCards.includes(cardType) && (
                                                <span className="text-xs px-2 py-1 bg-yellow-500/10 text-yellow-500 rounded border border-yellow-500/20">
                                                    Size: 2 Slots
                                                </span>
                                            )}
                                        </div>
                                        {cardNotes[cardType] && <p className="mt-2 text-brand-warning text-xs font-bold">Note: {cardNotes[cardType]}</p>}
                                    </div>
                                )}
                            </div>

                            {cardType && (
                                <div className="border-t border-border pt-4">
                                    {is10TCE ? render10TCEForm() : isMAB5LT ? renderMAB5LTForm() : renderStandardForm()}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="bg-surface-dim px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse border-t border-border">
                        <button onClick={handleSave} type="button" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-brand-primary text-base font-medium text-white hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary sm:ml-3 sm:w-auto sm:text-sm">
                            Save Configuration
                        </button>
                        <button onClick={onClear} type="button" className="mt-3 w-full inline-flex justify-center rounded-md border border-brand-warning shadow-sm px-4 py-2 bg-transparent text-base font-medium text-brand-warning hover:bg-brand-warning hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-warning sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm transition-colors">
                            Clear Data
                        </button>
                        <button onClick={onClose} type="button" className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-600 shadow-sm px-4 py-2 bg-transparent text-base font-medium text-text-dim hover:text-text-main hover:bg-surface focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm transition-colors">
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
