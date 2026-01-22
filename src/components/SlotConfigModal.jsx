import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
    bomDatabase, twoSlotCards, cardPortDefinitions,
    networkOpticOptions, clientOpticOptions, shelfDefinitions,
    powerDraw, cardNotes, channels, gigeNetworkOptics
} from '../data/r7Data';
import clsx from 'clsx';

// Filter Shelf dropdown component with West/East Filter and Custom options
function FilterShelfSelect({ value, onChange, className = '' }) {
    const presetOptions = ['West Filter', 'East Filter'];
    const isPreset = presetOptions.includes(value);
    const isCustom = value && !isPreset;
    const [showCustom, setShowCustom] = useState(isCustom);
    const [customValue, setCustomValue] = useState(isCustom ? value : '');

    // Sync with external value changes
    useEffect(() => {
        const valueIsPreset = presetOptions.includes(value);
        const valueIsCustom = value && !valueIsPreset;
        setShowCustom(valueIsCustom);
        if (valueIsCustom) {
            setCustomValue(value);
        }
    }, [value]);

    const handleSelectChange = (e) => {
        const selected = e.target.value;
        if (selected === '__custom__') {
            setShowCustom(true);
            setCustomValue('');
            onChange('');
        } else {
            setShowCustom(false);
            setCustomValue('');
            onChange(selected);
        }
    };

    const handleCustomChange = (e) => {
        const newVal = e.target.value;
        setCustomValue(newVal);
        onChange(newVal);
    };

    const selectValue = showCustom ? '__custom__' : (value || '');

    return (
        <div className="space-y-2">
            <select
                value={selectValue}
                onChange={handleSelectChange}
                className={`form-input ${className}`}
            >
                <option value="">-- Select Filter Shelf --</option>
                <option value="West Filter">West Filter</option>
                <option value="East Filter">East Filter</option>
                <option value="__custom__">Custom...</option>
            </select>
            {showCustom && (
                <input
                    type="text"
                    value={customValue}
                    onChange={handleCustomChange}
                    placeholder="Enter custom filter shelf"
                    className={`form-input ${className}`}
                />
            )}
        </div>
    );
}

export default function SlotConfigModal({ isOpen, onClose, shelfSize, slotId, currentConfig, slotsData = {}, mirrorSourceData, onSave, onClear }) {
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

    const is10TCE = cardType === '10TCE-PCN-16GU+100G';
    const isMAB5LT = cardType === 'MA-B5LT';
    const isGIGE = cardType === '2TWCC-PCN-2G7U';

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

    // Mirror Logic
    const mirrorOptions = React.useMemo(() => {
        if (!mirrorSourceData || !mirrorSourceData.shelves) return [];
        const opts = [];
        Object.values(mirrorSourceData.shelves).forEach(shelf => {
            if (!shelf.slots) return;
            Object.entries(shelf.slots).forEach(([sId, sData]) => {
                if (sData.cardType && !sData.cardType.startsWith('(Occupied')) {
                    opts.push({
                        label: `Shelf ${shelf.shelfNum || '?'} Slot ${sId}: ${sData.cardType}`,
                        value: JSON.stringify(sData),
                        key: `sh${shelf.shelfNum}-sl${sId}`
                    });
                }
            });
        });
        return opts;
    }, [mirrorSourceData]);

    const handleMirrorSelect = (e) => {
        const configStr = e.target.value;
        if (!configStr) return;
        try {
            const sourceConfig = JSON.parse(configStr);
            setCardType(sourceConfig.cardType);

            // Deep copy optics and flip filterShelf (East ↔ West)
            const flipFilterShelf = (shelf) => {
                if (shelf === 'East Filter') return 'West Filter';
                if (shelf === 'West Filter') return 'East Filter';
                return shelf; // Keep custom values as-is
            };
            const cleanOptics = (sourceConfig.optics || []).map(o => ({
                ...o,
                filterShelf: flipFilterShelf(o.filterShelf || '')
            }));
            setOptics(cleanOptics);

            setNumClientOptics(sourceConfig.numClientOptics || '10');
            setClientOptic(sourceConfig.clientOptic || '');
            setHdClientOptics(sourceConfig.hdClientOptics || new Array(5).fill(''));
            setIsDecom(sourceConfig.isDecom || false);
            setIsOpticsOnly(sourceConfig.isOpticsOnly || false);
            setCardMode(sourceConfig.cardMode || '2TRANS');
        } catch (err) { console.error("Mirror parse fail", err); }
    };

    const handleUpdateOptic = (newOptics) => {
        setOptics(newOptics);
    };

    const shelfDef = shelfDefinitions[shelfSize];

    // Auto-fill port slots when card type changes (moved from render to useEffect)
    useEffect(() => {
        if (!cardType) return;
        const portDefs = cardPortDefinitions[cardType] || cardPortDefinitions['default'];

        let needsUpdate = false;
        const newOptics = [...optics];

        portDefs.forEach((port, idx) => {
            if (!newOptics[idx]) newOptics[idx] = {};

            // Auto-fill network slot
            if (!newOptics[idx].networkOpticSlot && port.net) {
                newOptics[idx].networkOpticSlot = port.net;
                needsUpdate = true;
            }

            // Auto-fill client slot (with forced slot for GIGE)
            const forcedClientSlot = isGIGE ? (idx === 0 ? 'C1' : 'C2') : null;
            const targetClientSlot = forcedClientSlot || port.client;
            if (targetClientSlot && newOptics[idx].clientOpticSlot !== targetClientSlot) {
                newOptics[idx].clientOpticSlot = targetClientSlot;
                needsUpdate = true;
            }
        });

        if (needsUpdate) {
            setOptics(newOptics);
        }
    }, [cardType, isGIGE]);

    // Early return after all hooks
    if (!isOpen) return null;

    // Card Categories
    const cardCategories = {
        "GIGE": ["2TWCC-PCN-2G7U", "16TCC-PCN-4GUS+10G"],
        "10G": ["2WCC-PCN-10G", "4WCC-PCN-10G", "10TCE-PCN-16GU+100G"],
        "100G": ["WCC-PCN-100G", "WCC-PCN-100GB"],
        "Encrypted": ["9TCE-PCN-10GU+AES10G-F", "WCC-PCN-AES100GB-F"],
        "High Density": ["MA-B5LT"]
    };

    const renderCardOptions = () => {
        return Object.entries(cardCategories).map(([category, cards]) => {
            const validCards = cards.filter(cardKey => {
                // Ensure it exists in DB (sanity check) and isn't disallowed
                if (!bomDatabase[cardKey]) return false;
                if (shelfDef?.disallowedCards?.includes(cardKey)) return false;

                // 2-Slot Check
                if (twoSlotCards.includes(cardKey)) {
                    // Check if next slot exists (shelf limit) and is free
                    const nextSlotId = (parseInt(slotId) + 1).toString();

                    // 1. Check if next slot exists in this shelfSize
                    if (!shelfDef?.slots.includes(nextSlotId)) return false;

                    // 2. Check if next slot is occupied by *someone else*
                    const neighbor = slotsData[nextSlotId];
                    if (neighbor && neighbor.cardType) {
                        // Allow if it is occupied by OUR placeholder
                        if (neighbor.cardType !== `(Occupied by Slot ${slotId})`) {
                            return false;
                        }
                    }
                }
                return true;
            });

            if (validCards.length === 0) return null;

            return (
                <optgroup key={category} label={`-- ${category} --`}>
                    {validCards.map(c => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </optgroup>
            );
        });
    };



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
            // Get slot values (auto-fill is now handled by useEffect)
            const netSlot = port.net || '';
            const forcedClientSlot = isGIGE ? (idx === 0 ? 'C1' : 'C2') : null;
            const clientSlot = forcedClientSlot || port.client || data.clientOpticSlot || '';

            // Options
            const netOpts = isGIGE ? gigeNetworkOptics : (networkOpticOptions[cardType] || []);
            const cliOpts = clientOpticOptions[cardType] || [];

            return (
                <div key={idx} className="p-4 border border-border rounded-lg mb-4 bg-surface-dim" style={{ boxShadow: 'inset 0 6px 12px rgba(0,0,0,0.4), inset 0 -3px 6px rgba(255,255,255,0.15)' }}>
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
                                        value={clientSlot}
                                        onChange={(e) => updateOptic(idx, 'clientOpticSlot', e.target.value)}
                                        disabled={!!port.client || !!forcedClientSlot} // Lock if hardcoded or forced (2TWCC)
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
                                    <FilterShelfSelect
                                        value={data.filterShelf || ''}
                                        onChange={(val) => updateOptic(idx, 'filterShelf', val)}
                                    />
                                </div>
                                {isGIGE && (
                                    <div className="sm:col-span-2">
                                        <label className="block text-xs font-medium text-text-dim mb-1">Mode</label>
                                        <select
                                            value={cardMode}
                                            onChange={(e) => setCardMode(e.target.value)}
                                            className="form-input"
                                        >
                                            <option value="2TRANS">2TRANS</option>
                                            <option value="MUXW">MUXW</option>
                                        </select>
                                    </div>
                                )}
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

        // Ensure defaults
        if (!data.networkOpticSlot) updateOptic(0, 'networkOpticSlot', 'N');

        const netOpts = networkOpticOptions[cardType] || [];
        const cliOpts = clientOpticOptions[cardType] || [];

        return (
            <div className="space-y-4">
                <div className="p-4 border border-border rounded-lg bg-surface-dim" style={{ boxShadow: 'inset 0 6px 12px rgba(0,0,0,0.4), inset 0 -3px 6px rgba(255,255,255,0.15)' }}>
                    <div className="font-bold text-sm text-text-main mb-4">Configuration</div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 pb-4 border-b border-gray-700">
                        {/* 1. Network Top */}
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
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 pb-4 border-b border-gray-700">
                        {/* 2. Client Middle */}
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

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* 3. Extras Bottom */}
                        <div>
                            <label className="block text-xs font-medium text-text-dim mb-1">Filter Shelf</label>
                            <FilterShelfSelect
                                value={data.filterShelf || ''}
                                onChange={(val) => updateOptic(0, 'filterShelf', val)}
                            />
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
                    </div>
                </div>
            </div>
        );
    };

    const renderMAB5LTForm = () => {
        const data = optics[0] || {};
        // MA-B5LT has Net 1 (NE) and Client C1-C16 (QSFP28) + 4x QSFP10?
        // Wait, r7Data:
        // "MA-B5LT": ["(1061800720) QSFP28/112G/LR4/SM/LC", ... ]
        // Legacy: Single Network Port N?
        // Let's assume standard behavior for now unless specialized.
        // It has special handling for client optics (Multiple checkboxes or list?)
        // Legacy code: `hdClientOptics` array of 5 strings (C1-C4, C5-C8, etc).

        if (!data.networkOpticSlot) updateOptic(0, 'networkOpticSlot', 'N');
        const netOpts = networkOpticOptions[cardType] || [];
        const cliOpts = clientOpticOptions[cardType] || [];
        const slotRanges = ['C1-C4', 'C5-C8', 'C9-C12', 'C13-C16', 'C17-C20'];

        const updateHdOptic = (idx, val) => {
            const newArr = [...hdClientOptics];
            newArr[idx] = val;
            setHdClientOptics(newArr);
        };

        return (
            <div className="space-y-4">
                <div className="p-4 border border-border rounded-lg bg-surface-dim grid grid-cols-1 sm:grid-cols-2 gap-4" style={{ boxShadow: 'inset 0 6px 12px rgba(0,0,0,0.4), inset 0 -3px 6px rgba(255,255,255,0.15)' }}>
                    <div className="sm:col-span-2 font-bold text-sm text-text-main">Network Configuration (100G/200G)</div>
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
                        <FilterShelfSelect
                            value={data.filterShelf || ''}
                            onChange={(val) => updateOptic(0, 'filterShelf', val)}
                        />
                    </div>
                </div>

                <div className="p-4 border border-border rounded-lg bg-surface-dim" style={{ boxShadow: 'inset 0 6px 12px rgba(0,0,0,0.4), inset 0 -3px 6px rgba(255,255,255,0.15)' }}>
                    <div className="font-bold text-sm text-text-main mb-4">Client Ports Configuration (Groups of 4)</div>
                    <div className="grid grid-cols-1 gap-4">
                        {slotRanges.map((range, i) => (
                            <div key={range} className="flex items-center space-x-4">
                                <label className="w-24 text-sm font-medium text-text-dim">{range}</label>
                                <select
                                    value={hdClientOptics[i] || ''}
                                    onChange={(e) => updateHdOptic(i, e.target.value)}
                                    className="form-input flex-1"
                                >
                                    <option value="">-- No Optic --</option>
                                    {cliOpts.map(o => <option key={o} value={o}>{o}</option>)}
                                </select>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    };

    const render16TCCForm = () => {
        const portDefs = cardPortDefinitions[cardType] || cardPortDefinitions['default'];
        const netOpts = networkOpticOptions[cardType] || [];
        const cliOpts = clientOpticOptions[cardType] || [];
        const qtyOptions = [0, 1, 2, 3, 4, 5, 6, 7, 8];

        return portDefs.map((port, idx) => {
            const data = optics[idx] || {};
            // Ensure network slot is defaulted if empty (though usually prefilled by portDef)
            if (!data.networkOpticSlot && port.net) updateOptic(idx, 'networkOpticSlot', port.net);

            return (
                <div key={idx} className="p-4 border border-border rounded-lg mb-4 bg-surface-dim" style={{ boxShadow: 'inset 0 6px 12px rgba(0,0,0,0.4), inset 0 -3px 6px rgba(255,255,255,0.15)' }}>
                    <h4 className="text-sm font-bold text-text-main mb-2">{port.name}</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Network Section */}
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

                        {/* Client Section (Qty based) */}
                        <div>
                            <label className="block text-xs font-medium text-text-dim mb-1">Client Optic Type</label>
                            <select
                                value={data.clientOptic || ''}
                                onChange={(e) => updateOptic(idx, 'clientOptic', e.target.value)}
                                className="form-input"
                            >
                                {renderOptions(cliOpts, "Pick an optic")}
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-text-dim mb-1">Quantity (Max 8)</label>
                            <select
                                value={data.clientOpticQty || 0}
                                onChange={(e) => updateOptic(idx, 'clientOpticQty', e.target.value)}
                                className="form-input"
                            >
                                {qtyOptions.map(q => <option key={q} value={q}>{q}</option>)}
                            </select>
                        </div>

                        {/* Network Extras */}
                        <div>
                            <label className="block text-xs font-medium text-text-dim mb-1">Channel</label>
                            <select
                                value={data.channel || ''}
                                onChange={(e) => updateOptic(idx, 'channel', e.target.value)}
                                className="form-input"
                            >
                                {renderOptions(channels, "Select Channel")}
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-text-dim mb-1">Filter Shelf</label>
                            <FilterShelfSelect
                                value={data.filterShelf || ''}
                                onChange={(val) => updateOptic(idx, 'filterShelf', val)}
                            />
                        </div>
                    </div>
                </div>
            );
        });
    };

    const renderForm = () => {
        if (!cardType) return <div className="text-text-dim text-center py-8">Please select a card type above.</div>;
        if (is10TCE) return render10TCEForm();
        if (isMAB5LT) return renderMAB5LTForm();
        if (cardType === '16TCC-PCN-4GUS+10G') return render16TCCForm();
        return renderStandardForm();
    };

    return createPortal(
        <div className="fixed inset-0 z-50 overflow-y-auto" aria-modal="true" role="dialog">
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                <div className="fixed inset-0 bg-black/75 backdrop-enter" onClick={onClose} aria-hidden="true"></div>
                <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                <div className="inline-block align-bottom bg-white dark:bg-black rounded-lg text-left overflow-hidden shadow-xl sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full border border-gray-300 dark:border-gray-500 modal-enter">
                    <div className="bg-gray-100 dark:bg-black px-4 pt-5 pb-4 sm:p-6 sm:pb-4 border-b border-gray-300 dark:border-gray-500">
                        <div className="flex justify-between items-center">
                            <h3 className="text-xl leading-6 font-semibold text-text-main">
                                Configure Slot {slotId} <span className="text-text-dim font-normal">({shelfSize})</span>
                            </h3>
                            <button onClick={onClose} className="text-text-dim hover:text-text-main transition-colors">
                                <span className="sr-only">Close</span>
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <div className="px-4 py-5 sm:p-6">
                        <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
                            {/* Mirror Config */}
                            {mirrorOptions.length > 0 && (
                                <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                                    <label className="block text-sm font-bold text-blue-800 dark:text-blue-300 mb-2">
                                        Mirror Configuration from Location 1
                                    </label>
                                    <select
                                        onChange={handleMirrorSelect}
                                        className="form-input w-full border-blue-300 focus:border-blue-500 focus:ring-blue-500"
                                        defaultValue=""
                                    >
                                        <option value="" disabled>Select a card to mirror...</option>
                                        {mirrorOptions.map((opt) => (
                                            <option key={opt.key} value={opt.value}>
                                                {opt.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            {/* Card Selection */}
                            <div className="mb-6 p-4 bg-surface-dim rounded-lg border border-border" style={{ boxShadow: 'inset 0 6px 12px rgba(0,0,0,0.4), inset 0 -3px 6px rgba(255,255,255,0.15)' }}>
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
                                    {renderCardOptions()}
                                </select>
                                {cardType && (
                                    <div className="mt-3 text-sm text-text-dim bg-surface-dim p-3 rounded-md border-l-4 border-brand-accent">
                                        <p className="font-medium text-text-main mb-1">Specifications</p>
                                        <p>{bomDatabase[cardType]?.description}</p>
                                        <div className="mt-2 flex items-center space-x-4">
                                            <span className="text-xs px-2 py-1 bg-brand-accent/10 text-text-dim rounded border border-brand-accent/20">
                                                Power: {powerDraw[cardType] || 'N/A'}
                                            </span>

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
                                    {renderForm()}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="bg-surface-dim px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse border-t border-border shadow-inner">
                        <button onClick={handleSave} type="button" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 gradient-primary text-base font-medium text-white btn-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary sm:ml-3 sm:w-auto sm:text-sm">
                            Save Configuration
                        </button>
                        <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); onClear(e); }} type="button" className="mt-3 w-full inline-flex justify-center rounded-md border border-brand-warning shadow-sm px-4 py-2 bg-transparent text-base font-medium text-brand-warning hover:bg-brand-warning hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-warning sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm transition-colors">
                            Clear Data
                        </button>
                        <button onClick={onClose} type="button" className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-600 shadow-sm px-4 py-2 bg-transparent text-base font-medium text-text-dim hover:text-text-main hover:bg-surface focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm transition-colors">
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
}
