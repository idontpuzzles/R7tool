import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
    bomDatabase, twoSlotCards, cardPortDefinitions,
    networkOpticOptions, clientOpticOptions, shelfDefinitions,
    powerDraw, cardNotes, channels, gigeNetworkOptics, gigeBidiNetworkOptics,
    is10TCECard, isPassiveCard, isOscmCard, isNoOpticModule, OSC_OPTIC_KEY,
    TCE_40G_LR4_LANE_OPTICS, isBidiOptic, flipBidiOptic,
    normalizeOpticKey, normalizeTceClientOptics, validateCardForSlot
} from '../data/r7Data';
import { lookupBomEntry } from '../utils/bomLoader';

const PRESET_FILTER_SHELVES = ['West Filter', 'East Filter'];
const FIPS_100G_OPTIC = '(1061700619) CFP/112G/#DCTC/SM/LC';

// Filter Shelf dropdown component with West/East Filter and Custom options
function FilterShelfSelect({ value, onChange, className = '' }) {
    const isPreset = PRESET_FILTER_SHELVES.includes(value);
    const isCustomValue = Boolean(value && !isPreset);
    const [customSelected, setCustomSelected] = useState(false);

    const showCustom = isCustomValue || (customSelected && !value);
    const selectValue = showCustom ? '__custom__' : (value || '');

    const handleSelectChange = (e) => {
        const selected = e.target.value;
        if (selected === '__custom__') {
            setCustomSelected(true);
            onChange('');
        } else {
            setCustomSelected(false);
            onChange(selected);
        }
    };

    const handleCustomChange = (e) => {
        onChange(e.target.value);
    };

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
                    value={value || ''}
                    onChange={handleCustomChange}
                    placeholder="Enter custom filter shelf"
                    className={`form-input ${className}`}
                />
            )}
        </div>
    );
}

export default function SlotConfigModal({
    isOpen,
    onClose,
    shelfSize,
    slotId,
    isNewShelf = false,
    currentConfig,
    slotsData = {},
    mirrorSourceData,
    bomDatabase: externalBomDb,
    onSave,
    onClear
}) {
    const activeBomDb = externalBomDb || bomDatabase;

    const [cardType, setCardType] = useState('');
    const [optics, setOptics] = useState([]);
    const [tceClientOptics, setTceClientOptics] = useState(() => new Array(10).fill(''));
    const [tceQuickOptic, setTceQuickOptic] = useState('');
    const [tceQuickQty, setTceQuickQty] = useState('10');
    const [hdClientOptics, setHdClientOptics] = useState(() => new Array(5).fill('')); // MA-B5LT
    const [isDecom, setIsDecom] = useState(false);
    const [isOpticsOnly, setIsOpticsOnly] = useState(false);
    const [cardMode, setCardMode] = useState('2TRANS'); // For 2TWCC: 2TRANS or MUXW

    // Initialize from currentConfig when modal opens or currentConfig changes (e.g. Clear Data)
    useEffect(() => {
        if (isOpen) {
            setCardType(currentConfig?.cardType || '');
            setOptics(
                Array.isArray(currentConfig?.optics)
                    ? currentConfig.optics.map(o => (o ? {
                        ...o,
                        networkOptic: o.networkOptic ? normalizeOpticKey(o.networkOptic) : o.networkOptic,
                        clientOptic: o.clientOptic ? normalizeOpticKey(o.clientOptic) : o.clientOptic
                    } : {}))
                    : []
            );
            setTceClientOptics(normalizeTceClientOptics(currentConfig));
            setTceQuickOptic('');
            setTceQuickQty('10');
            setHdClientOptics(
                Array.isArray(currentConfig?.hdClientOptics)
                    ? currentConfig.hdClientOptics.map(o => (o ? normalizeOpticKey(o) : ''))
                    : new Array(5).fill('')
            );
            setIsDecom(currentConfig?.isDecom || false);
            setIsOpticsOnly(currentConfig?.isOpticsOnly || false);
            setCardMode(currentConfig?.cardMode || '2TRANS');
        }
    }, [isOpen, currentConfig]);

    // Auto-fill default network/client port slots whenever cardType changes or modal opens
    useEffect(() => {
        if (!isOpen || !cardType || isPassiveCard(cardType)) return;
        const isTce = is10TCECard(cardType);
        const isGige = cardType === '2TWCC-PCN-2G7U';

        setOptics(prev => {
            const next = prev.map(o => (o ? { ...o } : {}));
            let needsUpdate = false;

            if (isTce || cardType === 'MA-B5LT') {
                if (!next[0]) {
                    next[0] = { networkOpticSlot: 'N' };
                    needsUpdate = true;
                } else if (!next[0].networkOpticSlot) {
                    next[0].networkOpticSlot = 'N';
                    needsUpdate = true;
                }
            } else {
                const portDefs = cardPortDefinitions[cardType] || cardPortDefinitions['default'];
                portDefs.forEach((port, idx) => {
                    if (!next[idx]) {
                        next[idx] = {};
                        needsUpdate = true;
                    }
                    if (!next[idx].networkOpticSlot && port.net) {
                        next[idx].networkOpticSlot = port.net;
                        needsUpdate = true;
                    }
                    const forcedClientSlot = isGige ? (idx === 0 ? 'C1' : 'C2') : null;
                    const targetClientSlot = forcedClientSlot || port.client;
                    if (targetClientSlot && next[idx].clientOpticSlot !== targetClientSlot) {
                        next[idx].clientOpticSlot = targetClientSlot;
                        needsUpdate = true;
                    }
                });
            }

            return needsUpdate ? next : prev;
        });
    }, [cardType, isOpen]);

    // Mirror Logic (must stay before early return)
    const mirrorOptions = React.useMemo(() => {
        if (!mirrorSourceData || !mirrorSourceData.shelves) return [];
        const opts = [];
        const numSourceShelves = mirrorSourceData.numShelves || Object.keys(mirrorSourceData.shelves).length;
        for (let sIdx = 1; sIdx <= numSourceShelves; sIdx++) {
            const shelf = mirrorSourceData.shelves[sIdx.toString()];
            if (!shelf || !shelf.slots) continue;
            Object.entries(shelf.slots).forEach(([sId, sData]) => {
                if (sData?.cardType && !sData.cardType.startsWith('(Occupied')) {
                    const check = validateCardForSlot(sData.cardType, shelfSize, slotId, slotsData, activeBomDb);
                    const baseLabel = `Shelf ${shelf.shelfNum || sIdx} Slot ${sId}: ${sData.cardType}`;
                    opts.push({
                        label: check.valid ? baseLabel : `${baseLabel} — Unavailable: ${check.reason}`,
                        disabled: !check.valid,
                        value: JSON.stringify(sData),
                        key: `sh${shelf.shelfNum || sIdx}-sl${sId}`
                    });
                }
            });
        }
        return opts;
    }, [mirrorSourceData, shelfSize, slotId, slotsData, activeBomDb]);

    // Early return after all hooks
    if (!isOpen) return null;

    const is10TCE = is10TCECard(cardType);
    const isMAB5LT = cardType === 'MA-B5LT';
    const isGIGE = cardType === '2TWCC-PCN-2G7U';
    const isPassive = isPassiveCard(cardType);
    const isOscm = isOscmCard(cardType);
    const isNoOptic = isNoOpticModule(cardType);
    const isFips100G = cardType === 'WCC-PCN-AES100GB-F' || cardType === '10TCE-PCN-16GU+AES100G-F';
    const shelfDef = shelfDefinitions[shelfSize];

    const handleCardChange = (e) => {
        setCardType(e.target.value);
        setOptics([]);
        setTceClientOptics(new Array(10).fill(''));
        setTceQuickOptic('');
        setTceQuickQty('10');
        setHdClientOptics(new Array(5).fill(''));
        setIsDecom(false);
        setIsOpticsOnly(false);
        setCardMode('2TRANS');
    };

    const handleSave = () => {
        if (isNoOptic) {
            onSave({
                cardType,
                optics: [],
                isDecom: isNewShelf ? false : isDecom,
                isOpticsOnly: false,
            });
            return;
        }
        const savedOptics = optics.map(o => (o ? { ...o } : {}));
        if ((is10TCE || isMAB5LT) && savedOptics.length > 0 && !savedOptics[0].networkOpticSlot) {
            savedOptics[0].networkOpticSlot = 'N';
        }
        if (isOscm) {
            savedOptics.forEach((o, idx) => {
                if (o.networkOptic && !o.networkOpticSlot) {
                    o.networkOpticSlot = idx === 0 ? 'P1' : 'P2';
                }
            });
        }
        onSave({
            cardType,
            optics: savedOptics,
            isDecom: isNewShelf ? false : isDecom,
            isOpticsOnly: isNewShelf ? false : isOpticsOnly,
            tceClientOptics: is10TCE ? [...tceClientOptics] : undefined,
            hdClientOptics: isMAB5LT ? [...hdClientOptics] : undefined,
            cardMode: isGIGE ? cardMode : undefined,
        });
    };

    const updateOptic = (index, field, value) => {
        const newOptics = optics.map(o => (o ? { ...o } : {}));
        if (!newOptics[index]) newOptics[index] = {};
        newOptics[index][field] = value;

        if (field === 'networkOptic') {
            if (isBidiOptic(value)) {
                newOptics[index].channel = '';
            } else if (isGIGE) {
                const parts = value.split('#');
                if (parts.length > 1) {
                    const suffix = parts[1];
                    const foundChannel = channels.find(ch => ch.includes(`-${suffix}-`));
                    newOptics[index].channel = foundChannel || '';
                } else {
                    newOptics[index].channel = '';
                }
            }
        }

        setOptics(newOptics);
    };

    const handleMirrorSelect = (e) => {
        const configStr = e.target.value;
        if (!configStr) return;
        try {
            const sourceConfig = JSON.parse(configStr);
            const check = validateCardForSlot(sourceConfig.cardType, shelfSize, slotId, slotsData, activeBomDb);
            if (!check.valid) return;

            setCardType(sourceConfig.cardType);

            // Deep copy optics, flip filterShelf (East ↔ West) and complementary BiDi optic
            const flipFilterShelf = (shelf) => {
                if (shelf === 'East Filter') return 'West Filter';
                if (shelf === 'West Filter') return 'East Filter';
                return shelf; // Keep custom values as-is
            };
            const cleanOptics = (sourceConfig.optics || []).map(o => {
                const normalizedNet = o?.networkOptic ? normalizeOpticKey(o.networkOptic) : '';
                const normalizedClient = o?.clientOptic ? normalizeOpticKey(o.clientOptic) : '';
                return {
                    ...o,
                    networkOptic: normalizedNet ? flipBidiOptic(normalizedNet) : '',
                    clientOptic: normalizedClient,
                    filterShelf: flipFilterShelf(o?.filterShelf || '')
                };
            });
            setOptics(cleanOptics);

            setTceClientOptics(normalizeTceClientOptics(sourceConfig));
            setTceQuickOptic('');
            setTceQuickQty('10');
            setHdClientOptics(
                Array.isArray(sourceConfig.hdClientOptics)
                    ? sourceConfig.hdClientOptics.map(o => (o ? normalizeOpticKey(o) : ''))
                    : new Array(5).fill('')
            );
            setIsDecom(sourceConfig.isDecom || false);
            setIsOpticsOnly(sourceConfig.isOpticsOnly || false);
            setCardMode(sourceConfig.cardMode || '2TRANS');
        } catch (err) {
            console.error("Mirror parse fail", err);
        }
    };

    // Card Categories
    const cardCategories = {
        "GIGE": ["2TWCC-PCN-2G7U", "16TCC-PCN-4GUS+10G"],
        "10G": ["2WCC-PCN-10G", "4WCC-PCN-10G", "10TCE-PCN-16GU+100G"],
        "100G": ["WCC-PCN-100G", "WCC-PCN-100GB"],
        "Encrypted": ["9TCE-PCN-10GU+AES10G-F", "10TCE-PCN-16GU+AES100G-F", "WCC-PCN-AES100GB-F"],
        "High Density": ["MA-B5LT"],
        "Common / Line": ["OSCM-PN", "OSFM+#1510", "PSCU", "HDSCM-PN"],
        "Optical Amplifiers": ["EDFA-C-D20-VGC-DM", "EDFA-C-D20-VLGC-DM"],
        "Dispersion Comp (DCM)": [
            "DCF-M/010/SSMF",
            "DCF-M/020/SSMF",
            "DCF-M/030/SSMF",
            "DCF-M/040/SSMF",
            "DCF-M/050/SSMF"
        ],
        "Protection / Passive": ["2PM/SM", "2PM/MM"]
    };

    const renderCardOptions = () => {
        return Object.entries(cardCategories).map(([category, cards]) => {
            const validCards = cards.filter(cardKey => {
                if (!lookupBomEntry(activeBomDb, cardKey)) return false;
                if (shelfDef?.disallowedCards?.includes(cardKey)) return false;
                if (shelfDef?.allowedCards && !shelfDef.allowedCards.includes(cardKey)) return false;

                // 2-Slot Check
                if (twoSlotCards.includes(cardKey)) {
                    const nextSlotId = shelfDef?.getPeerSlot ? shelfDef.getPeerSlot(slotId) : null;
                    if (!nextSlotId || !shelfDef?.slots.includes(nextSlotId)) return false;

                    const neighbor = slotsData[nextSlotId];
                    if (neighbor && neighbor.cardType && neighbor.cardType !== `(Occupied by Slot ${slotId})`) {
                        return false;
                    }
                }
                return true;
            });

            if (validCards.length === 0) return null;

            return (
                <optgroup key={category} label={`-- ${category} --`}>
                    {validCards.map(c => {
                        const allowedSlots = shelfDef?.cardAllowedSlots?.[c];
                        const isSlotDisallowed = allowedSlots && !allowedSlots.includes(slotId);
                        const isCurrentlySelected = c === cardType;
                        return (
                            <option
                                key={c}
                                value={c}
                                disabled={isSlotDisallowed && !isCurrentlySelected}
                            >
                                {isSlotDisallowed ? `${c} (7HU: Slots 3-4, 9-11, 16-18 only)` : c}
                            </option>
                        );
                    })}
                </optgroup>
            );
        });
    };

    // Helpers for select options (including legacy value preservation)
    const renderOptions = (items, placeholder, currentValue = '') => {
        const hasLegacy = Boolean(currentValue && !items.includes(currentValue));
        return (
            <>
                <option value="">{placeholder}</option>
                {items.map(i => <option key={i} value={i}>{i}</option>)}
                {hasLegacy && (
                    <option value={currentValue}>{currentValue} (Legacy / Non-standard)</option>
                )}
            </>
        );
    };

    const renderNetworkOpticOptions = (items, currentValue = '') => {
        const useBidiGroups = isGIGE;
        if (!useBidiGroups) {
            return renderOptions(items, "Pick an optic", currentValue);
        }

        const dwdmItems = gigeNetworkOptics;
        const bidiItems = gigeBidiNetworkOptics;
        const allItems = [...dwdmItems, ...bidiItems];
        const hasLegacy = Boolean(currentValue && !allItems.includes(currentValue));

        return (
            <>
                <option value="">Pick an optic</option>
                {dwdmItems.length > 0 && (
                    <optgroup label="-- DWDM --">
                        {dwdmItems.map(i => <option key={i} value={i}>{i}</option>)}
                    </optgroup>
                )}
                {bidiItems.length > 0 && (
                    <optgroup label="-- Single-Fiber BiDi --">
                        {bidiItems.map(i => <option key={i} value={i}>{i}</option>)}
                    </optgroup>
                )}
                {hasLegacy && (
                    <option value={currentValue}>{currentValue} (Legacy / Non-standard)</option>
                )}
            </>
        );
    };

    const renderClientOpticOptions = (items, currentValue = '') => {
        if (!items.some(opt => isBidiOptic(opt))) {
            return renderOptions(items, "Pick an optic", currentValue);
        }

        const standardItems = items.filter(opt => !isBidiOptic(opt));
        const bidiItems = items.filter(opt => isBidiOptic(opt));
        const hasLegacy = Boolean(currentValue && !items.includes(currentValue));

        return (
            <>
                <option value="">Pick an optic</option>
                {standardItems.length > 0 && (
                    <optgroup label="-- Standard Client --">
                        {standardItems.map(i => <option key={i} value={i}>{i}</option>)}
                    </optgroup>
                )}
                {bidiItems.length > 0 && (
                    <optgroup label="-- Single-Fiber BiDi --">
                        {bidiItems.map(i => <option key={i} value={i}>{i}</option>)}
                    </optgroup>
                )}
                {hasLegacy && (
                    <option value={currentValue}>{currentValue} (Legacy / Non-standard)</option>
                )}
            </>
        );
    };

    const renderFipsWarning = (opticValue) => {
        if (!isFips100G || !opticValue || opticValue === FIPS_100G_OPTIC) return null;
        return (
            <div className="mt-2 p-2 rounded border border-red-500/60 bg-red-500/10 text-red-500 dark:text-red-400 text-xs font-semibold">
                Non-FIPS optic detected ({opticValue}). Switch to {FIPS_100G_OPTIC} for FIPS encryption.
            </div>
        );
    };

    const renderStandardForm = () => {
        const portDefs = cardPortDefinitions[cardType] || cardPortDefinitions['default'];

        return (
            <>
                {isGIGE && (
                    <div className="p-4 border border-border rounded-lg mb-4 bg-surface-dim" style={{ boxShadow: 'inset 0 6px 12px rgba(0,0,0,0.4), inset 0 -3px 6px rgba(255,255,255,0.15)' }}>
                        <label className="block text-xs font-medium text-text-dim mb-1">Card Mode</label>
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
                {portDefs.map((port, idx) => {
                    const data = optics[idx] || {};
                    const forcedClientSlot = isGIGE ? (idx === 0 ? 'C1' : 'C2') : null;
                    const clientSlot = forcedClientSlot || port.client || data.clientOpticSlot || '';
                    const bidiSelected = isBidiOptic(data.networkOptic);

                    const netOpts = isGIGE
                        ? [...gigeNetworkOptics, ...gigeBidiNetworkOptics]
                        : (networkOpticOptions[cardType] || []);
                    const cliOpts = clientOpticOptions[cardType] || [];

                    return (
                        <div key={`${cardType}-${idx}`} className="p-4 border border-border rounded-lg mb-4 bg-surface-dim" style={{ boxShadow: 'inset 0 6px 12px rgba(0,0,0,0.4), inset 0 -3px 6px rgba(255,255,255,0.15)' }}>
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
                                                {renderNetworkOpticOptions(netOpts, data.networkOptic || '')}
                                            </select>
                                            {renderFipsWarning(data.networkOptic)}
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
                                {(cliOpts.length > 0) && (
                                    <>
                                        <div>
                                            <label className="block text-xs font-medium text-text-dim mb-1">Client Optic</label>
                                            <select
                                                value={data.clientOptic || ''}
                                                onChange={(e) => updateOptic(idx, 'clientOptic', e.target.value)}
                                                className="form-input"
                                            >
                                                {renderClientOpticOptions(cliOpts, data.clientOptic || '')}
                                            </select>
                                            {isBidiOptic(data.clientOptic) && (
                                                <p className="mt-1 text-[11px] text-text-dim">
                                                    Single-fiber BiDi client: pair complementary wavelength on connected client equipment.
                                                </p>
                                            )}
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-text-dim mb-1">Client Port Slot</label>
                                            <input
                                                type="text"
                                                value={clientSlot}
                                                onChange={(e) => updateOptic(idx, 'clientOpticSlot', e.target.value)}
                                                disabled={!!port.client || !!forcedClientSlot}
                                                className="form-input"
                                            />
                                        </div>
                                    </>
                                )}

                                {/* 3. Network Extras (Channel + Filter Shelf) */}
                                {port.net && (
                                    <>
                                        <div>
                                            <label className="block text-xs font-medium text-text-dim mb-1">Channel</label>
                                            <select
                                                value={bidiSelected ? '' : (data.channel || '')}
                                                onChange={(e) => updateOptic(idx, 'channel', e.target.value)}
                                                className="form-input disabled:opacity-70 disabled:bg-surface-dim disabled:cursor-not-allowed"
                                                disabled={isGIGE || bidiSelected}
                                            >
                                                {renderOptions(
                                                    channels,
                                                    bidiSelected ? "N/A (BiDi Single-Fiber)" : "Select Channel",
                                                    bidiSelected ? '' : (data.channel || '')
                                                )}
                                            </select>
                                            {bidiSelected && (
                                                <p className="mt-1 text-[11px] text-text-dim">
                                                    Single-fiber BiDi: pair complementary wavelength at remote end.
                                                </p>
                                            )}
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-text-dim mb-1">Filter Shelf</label>
                                            <FilterShelfSelect
                                                value={data.filterShelf || ''}
                                                onChange={(val) => updateOptic(idx, 'filterShelf', val)}
                                            />
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    );
                })}
            </>
        );
    };

    const render10TCEForm = () => {
        const data = optics[0] || {};
        const netOpts = networkOpticOptions[cardType] || [];
        const cliOpts = clientOpticOptions[cardType] || [];

        const parsedQuickQty = parseInt(tceQuickQty, 10);
        const clampedQuickQty = Number.isNaN(parsedQuickQty) ? 1 : Math.max(1, Math.min(10, parsedQuickQty));

        const handleUpdateTceSlot = (idx, val) => {
            setTceClientOptics(prev => {
                const next = [...prev];
                next[idx] = val;
                return next;
            });
        };

        const handleQuickFill = () => {
            if (!tceQuickOptic) return;
            setTceClientOptics(
                Array.from({ length: 10 }, (_, idx) => (idx < clampedQuickQty ? tceQuickOptic : ''))
            );
        };

        const handleApply40GLr4 = (startIdx) => {
            setTceClientOptics(prev => {
                const next = [...prev];
                TCE_40G_LR4_LANE_OPTICS.forEach((laneOptic, offset) => {
                    next[startIdx + offset] = laneOptic;
                });
                return next;
            });
        };

        const handleClearTceClients = () => {
            setTceClientOptics(new Array(10).fill(''));
        };

        return (
            <div className="space-y-4">
                <div className="p-4 border border-border rounded-lg bg-surface-dim" style={{ boxShadow: 'inset 0 6px 12px rgba(0,0,0,0.4), inset 0 -3px 6px rgba(255,255,255,0.15)' }}>
                    <div className="font-bold text-sm text-text-main mb-4">Network Configuration</div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 pb-4 border-b border-gray-700">
                        <div>
                            <label className="block text-xs font-medium text-text-dim mb-1">Network Optic</label>
                            <select
                                value={data.networkOptic || ''}
                                onChange={(e) => updateOptic(0, 'networkOptic', e.target.value)}
                                className="form-input"
                            >
                                {renderOptions(netOpts, "Pick an optic", data.networkOptic || '')}
                            </select>
                            {renderFipsWarning(data.networkOptic)}
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-text-dim mb-1">Network Slot</label>
                            <input type="text" value={data.networkOpticSlot || 'N'} disabled className="form-input" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-text-dim mb-1">Filter Shelf</label>
                            <FilterShelfSelect
                                key={cardType}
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
                                {renderOptions(channels, "Select Channel", data.channel || '')}
                            </select>
                        </div>
                    </div>
                </div>

                <div className="p-4 border border-border rounded-lg bg-surface-dim" style={{ boxShadow: 'inset 0 6px 12px rgba(0,0,0,0.4), inset 0 -3px 6px rgba(255,255,255,0.15)' }}>
                    <div className="font-bold text-sm text-text-main mb-3">Client Ports Configuration (C1–C10)</div>

                    {/* Quick Fill & 40G LR4 Presets */}
                    <div className="p-3 mb-4 rounded-md border border-border bg-surface/60 space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-end">
                            <div className="sm:col-span-6">
                                <label className="block text-xs font-medium text-text-dim mb-1">Quick Fill Client Optic</label>
                                <select
                                    value={tceQuickOptic}
                                    onChange={(e) => setTceQuickOptic(e.target.value)}
                                    className="form-input"
                                >
                                    {renderOptions(cliOpts, "-- Select Optic for Quick Fill --")}
                                </select>
                            </div>
                            <div className="sm:col-span-2">
                                <label className="block text-xs font-medium text-text-dim mb-1">Qty (1–10)</label>
                                <input
                                    type="number"
                                    min="1"
                                    max="10"
                                    value={tceQuickQty}
                                    onChange={(e) => setTceQuickQty(e.target.value)}
                                    className="form-input"
                                />
                            </div>
                            <div className="sm:col-span-4">
                                <button
                                    type="button"
                                    onClick={handleQuickFill}
                                    disabled={!tceQuickOptic}
                                    className="w-full px-3 py-2 text-xs font-semibold rounded-md gradient-secondary text-white disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
                                >
                                    Fill C1–C{clampedQuickQty}
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            <button
                                type="button"
                                onClick={() => handleApply40GLr4(0)}
                                className="px-3 py-1.5 text-xs font-medium rounded border border-brand-link text-brand-link hover:bg-brand-link hover:text-white transition-colors"
                            >
                                40G LR4 (C1–C4)
                            </button>
                            <button
                                type="button"
                                onClick={() => handleApply40GLr4(4)}
                                className="px-3 py-1.5 text-xs font-medium rounded border border-brand-link text-brand-link hover:bg-brand-link hover:text-white transition-colors"
                            >
                                40G LR4 (C5–C8)
                            </button>
                            <button
                                type="button"
                                onClick={handleClearTceClients}
                                className="px-3 py-1.5 text-xs font-medium rounded border border-gray-500 text-text-dim hover:text-text-main hover:bg-surface transition-colors ml-auto"
                            >
                                Clear Clients
                            </button>
                        </div>
                    </div>

                    {/* Individual C1-C10 Slot Dropdowns */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {Array.from({ length: 10 }, (_, idx) => {
                            const val = tceClientOptics[idx] || '';
                            return (
                                <div key={idx} className="flex items-center space-x-2">
                                    <label className="w-8 text-xs font-bold text-text-dim flex-none">C{idx + 1}</label>
                                    <select
                                        value={val}
                                        onChange={(e) => handleUpdateTceSlot(idx, e.target.value)}
                                        className="form-input flex-1 text-xs"
                                    >
                                        {renderOptions(cliOpts, "-- No Optic --", val)}
                                    </select>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        );
    };

    const renderMAB5LTForm = () => {
        const data = optics[0] || {};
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
                            {renderOptions(netOpts, "Pick an optic", data.networkOptic || '')}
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
                            {renderOptions(channels, "Select Channel", data.channel || '')}
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-text-dim mb-1">Filter Shelf</label>
                        <FilterShelfSelect
                            key={cardType}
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
                                    {renderOptions(cliOpts, "-- No Optic --", hdClientOptics[i] || '')}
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

            return (
                <div key={`${cardType}-${idx}`} className="p-4 border border-border rounded-lg mb-4 bg-surface-dim" style={{ boxShadow: 'inset 0 6px 12px rgba(0,0,0,0.4), inset 0 -3px 6px rgba(255,255,255,0.15)' }}>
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
                                {renderOptions(netOpts, "Pick an optic", data.networkOptic || '')}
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
                                {renderOptions(cliOpts, "Pick an optic", data.clientOptic || '')}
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
                                {renderOptions(channels, "Select Channel", data.channel || '')}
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

    const updateOscmPort = (index, field, value) => {
        const newOptics = [0, 1].map(i => (optics[i] ? { ...optics[i] } : {}));
        newOptics[index][field] = value;
        const portSlot = index === 0 ? 'P1' : 'P2';
        if (field === 'networkOptic') {
            newOptics[index].networkOpticSlot = value ? portSlot : '';
            if (!value) {
                newOptics[index].filterShelf = '';
            }
        } else if (newOptics[index].networkOptic && !newOptics[index].networkOpticSlot) {
            newOptics[index].networkOpticSlot = portSlot;
        }
        setOptics(newOptics);
    };

    const renderOscmForm = () => {
        const portDefs = cardPortDefinitions['OSCM-PN'] || [];
        return (
            <div className="space-y-4">
                {portDefs.map((port, idx) => {
                    const data = optics[idx] || {};
                    return (
                        <div key={`OSCM-PN-${idx}`} className="p-4 border border-border rounded-lg bg-surface-dim" style={{ boxShadow: 'inset 0 6px 12px rgba(0,0,0,0.4), inset 0 -3px 6px rgba(255,255,255,0.15)' }}>
                            <h4 className="text-sm font-bold text-text-main mb-2">{port.name}</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-medium text-text-dim mb-1">OSC Optic</label>
                                    <select
                                        value={data.networkOptic || ''}
                                        onChange={(e) => updateOscmPort(idx, 'networkOptic', e.target.value)}
                                        className="form-input"
                                    >
                                        <option value="">-- None --</option>
                                        <option value={OSC_OPTIC_KEY}>{OSC_OPTIC_KEY}</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-text-dim mb-1">Direction / Filter Shelf</label>
                                    <FilterShelfSelect
                                        value={data.filterShelf || ''}
                                        onChange={(val) => updateOscmPort(idx, 'filterShelf', val)}
                                    />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        );
    };

    const renderForm = () => {
        if (!cardType) return <div className="text-text-dim text-center py-8">Please select a card type above.</div>;
        if (isNoOptic) {
            const noOpticMessage = isPassive
                ? 'Passive protection module — no pluggable optics or wavelength configuration required.'
                : cardType === 'HDSCM-PN'
                    ? 'HDSCM-PN connects a gateway SH12 sub-shelf to the R7 Master shelf (confirm management FE SFPs per LLD; no DWDM channel tuning required).'
                    : 'Common / amplifier / DCM module — no pluggable optics or DWDM channel tuning required.';
            return (
                <div className="p-4 border border-border rounded-lg bg-surface-dim text-sm text-text-dim">
                    {noOpticMessage}
                </div>
            );
        }
        if (isOscm) return renderOscmForm();
        if (is10TCE) return render10TCEForm();
        if (isMAB5LT) return renderMAB5LTForm();
        if (cardType === '16TCC-PCN-4GUS+10G') return render16TCCForm();
        return renderStandardForm();
    };

    const cardSpecsEntry = cardType ? lookupBomEntry(activeBomDb, cardType) : null;
    const allowedSlotsForCard = cardType ? shelfDef?.cardAllowedSlots?.[cardType] : null;
    const isSlotRestrictedWarning = Boolean(allowedSlotsForCard && !allowedSlotsForCard.includes(slotId));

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
                                        value=""
                                    >
                                        <option value="" disabled>Select a card to mirror...</option>
                                        {mirrorOptions.map((opt) => (
                                            <option key={opt.key} value={opt.value} disabled={opt.disabled}>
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
                                        {cardType && !isNewShelf && (
                                            <>
                                                {!isNoOptic && (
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
                                                )}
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
                                        <p>{cardSpecsEntry?.description}</p>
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
                                        {isSlotRestrictedWarning && (
                                            <p className="mt-2 p-2 rounded border border-red-500/60 bg-red-500/10 text-red-500 dark:text-red-400 text-xs font-bold">
                                                Warning: {cardType} in {shelfSize} is restricted to approved cooling slots ({allowedSlotsForCard.join(', ')}). Slot {slotId} is not approved.
                                            </p>
                                        )}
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

