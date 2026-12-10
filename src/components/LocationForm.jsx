import React, { useState } from 'react';
import ShelfDiagram from './ShelfDiagram';
import SlotConfigModal from './SlotConfigModal';
import ShelfSizingHelperModal from './ShelfSizingHelperModal';
import { shelfDefinitions, twoSlotCards, isPassiveShelf } from '../data/r7Data';
import { SHELF_BUILD_SPECS } from '../data/shelfCatalog';
import { getLocationShelfContext, computeShelfHardware } from '../utils/shelfBomEngine';

function formatMoney(value) {
    if (value == null || Number.isNaN(value)) return 'TBD';
    return '$' + value.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

export default function LocationForm({ data, mirrorSourceData, bomDatabase, onUpdate }) {
    const [modalState, setModalState] = useState({ isOpen: false, shelfId: null, slotId: null, shelfSize: null });
    const [expandedHwShelves, setExpandedHwShelves] = useState({});
    const [helperModalState, setHelperModalState] = useState({ isOpen: false, shelfId: null });

    const locCtx = getLocationShelfContext(data);

    const handleClliChange = (e) => {
        onUpdate({ ...data, clli: e.target.value });
    };

    const handleLocationFieldChange = (field, value) => {
        onUpdate({ ...data, [field]: value });
    };

    const handleNumShelvesChange = (e) => {
        const num = parseInt(e.target.value, 10);
        // Initialize new shelves if they don't exist
        const newShelves = { ...data.shelves };
        for (let i = 1; i <= num; i++) {
            if (!newShelves[i]) {
                newShelves[i] = { shelfNum: '', size: '', isNewShelf: false, slots: {} };
            }
        }
        onUpdate({ ...data, numShelves: num, shelves: newShelves });
    };

    const hasOtherNewF7Master = (excludeShelfId) => {
        const total = data.numShelves || 1;
        for (let i = 1; i <= total; i++) {
            const sid = i.toString();
            if (sid === excludeShelfId) continue;
            const s = data.shelves?.[sid];
            const spec = s?.size ? SHELF_BUILD_SPECS[s.size] : null;
            if (s?.isNewShelf && spec?.family === 'F7' && (s.role || 'master') === 'master') {
                return true;
            }
        }
        return false;
    };

    const hasEarlier12Hu = (targetShelfId) => {
        const targetIdx = parseInt(targetShelfId, 10);
        for (let i = 1; i < targetIdx; i++) {
            if (data.shelves?.[i.toString()]?.size === '12HU') {
                return true;
            }
        }
        return false;
    };

    const handleShelfChange = (shelfId, field, value) => {
        const prevShelf = data.shelves[shelfId] || { shelfNum: '', size: '', slots: {} };
        const newShelf = { ...prevShelf, [field]: value };

        if (field === 'size' && value !== prevShelf.size) {
            newShelf.slots = {}; // Reset slots on size change
            newShelf.isNewShelf = false;
            const spec = SHELF_BUILD_SPECS[value];
            if (spec) {
                newShelf.powerChoice = spec.defaultPower;
                if (spec.family === 'F7') {
                    newShelf.role = hasOtherNewF7Master(shelfId) ? 'expansion' : 'master';
                    newShelf.includeExpansionLink = true;
                } else if (spec.family === 'F8') {
                    newShelf.r7MasterStatus = 'existing';
                    newShelf.isAdditionalSh12 = value === '12HU' ? hasEarlier12Hu(shelfId) : false;
                    newShelf.includeRtu = false;
                }
            }
        }

        if (field === 'isNewShelf' && value === true) {
            const spec = SHELF_BUILD_SPECS[newShelf.size];
            if (spec) {
                if (!newShelf.powerChoice) {
                    newShelf.powerChoice = spec.defaultPower;
                }
                if (spec.family === 'F7') {
                    if (!newShelf.role) {
                        newShelf.role = hasOtherNewF7Master(shelfId) ? 'expansion' : 'master';
                    }
                    if (newShelf.includeExpansionLink === undefined) {
                        newShelf.includeExpansionLink = true;
                    }
                } else if (spec.family === 'F8') {
                    if (!newShelf.r7MasterStatus) {
                        newShelf.r7MasterStatus = 'existing';
                    }
                    if (newShelf.size === '12HU' && newShelf.isAdditionalSh12 === undefined) {
                        newShelf.isAdditionalSh12 = hasEarlier12Hu(shelfId);
                    }
                }
            }
            // Strip decom / optics-only flags when building a new shelf
            if (newShelf.slots && typeof newShelf.slots === 'object') {
                const cleanedSlots = {};
                Object.entries(newShelf.slots).forEach(([slotKey, slotVal]) => {
                    if (slotVal && typeof slotVal === 'object') {
                        cleanedSlots[slotKey] = { ...slotVal, isDecom: false, isOpticsOnly: false };
                    } else {
                        cleanedSlots[slotKey] = slotVal;
                    }
                });
                newShelf.slots = cleanedSlots;
            }
        }

        onUpdate({
            ...data,
            shelves: { ...data.shelves, [shelfId]: newShelf }
        });
    };

    const handleApplyHelper = ({ size, powerChoice }) => {
        const shelfId = helperModalState.shelfId;
        if (!shelfId) return;
        const prevShelf = data.shelves?.[shelfId] || { shelfNum: shelfId, size: '', slots: {} };
        const spec = SHELF_BUILD_SPECS[size];

        const nextShelf = {
            ...prevShelf,
            shelfNum: prevShelf.shelfNum && prevShelf.shelfNum.trim() ? prevShelf.shelfNum : shelfId,
            size,
            slots: {},
            isNewShelf: true,
            powerChoice: powerChoice || spec?.defaultPower || ''
        };

        if (spec?.family === 'F7') {
            nextShelf.role = hasOtherNewF7Master(shelfId) ? 'expansion' : 'master';
            nextShelf.includeExpansionLink = true;
        } else if (spec?.family === 'F8') {
            nextShelf.r7MasterStatus = 'existing';
            nextShelf.isAdditionalSh12 = size === '12HU' ? hasEarlier12Hu(shelfId) : false;
            nextShelf.includeRtu = false;
        }

        onUpdate({
            ...data,
            shelves: { ...data.shelves, [shelfId]: nextShelf }
        });
        setHelperModalState({ isOpen: false, shelfId: null });
    };

    const toggleHwExpanded = (shelfId) => {
        setExpandedHwShelves(prev => ({
            ...prev,
            [shelfId]: !prev[shelfId]
        }));
    };

    const handleSlotClick = (shelfId, slotId) => {
        const shelf = data.shelves[shelfId];
        if (!shelf.shelfNum || !shelf.size) return;

        setModalState({
            isOpen: true,
            shelfId: shelfId,
            slotId: slotId,
            shelfSize: shelf.size
        });
    };

    const handleSaveSlot = (config) => {
        const { shelfId, slotId, shelfSize } = modalState;
        const currentSlots = { ...data.shelves[shelfId].slots };
        const shelfDef = shelfDefinitions[shelfSize];
        const isTwoSlot = twoSlotCards.includes(config.cardType);

        currentSlots[slotId] = config;

        // Handle 2-Slot Peer
        if (shelfDef && shelfDef.getPeerSlot) {
            const peerId = shelfDef.getPeerSlot(slotId);
            if (peerId) {
                if (isTwoSlot) {
                    currentSlots[peerId] = { cardType: `(Occupied by Slot ${slotId})` };
                } else {
                    if (currentSlots[peerId] && currentSlots[peerId].cardType === `(Occupied by Slot ${slotId})`) {
                        delete currentSlots[peerId];
                    }
                }
            }
        }

        onUpdate({
            ...data,
            shelves: {
                ...data.shelves,
                [shelfId]: { ...data.shelves[shelfId], slots: currentSlots }
            }
        });
        setModalState({ isOpen: false, shelfId: null, slotId: null, shelfSize: null });
    };

    const handleClearSlot = (e) => {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        try {
            const { shelfId, slotId, shelfSize } = modalState;

            if (!shelfId || !data.shelves[shelfId]) {
                console.error('Error clearing slot: Shelf data missing', { shelfId, shelves: data.shelves });
                return;
            }

            const currentSlots = { ...data.shelves[shelfId].slots };
            const shelfDef = shelfDefinitions[shelfSize];

            delete currentSlots[slotId];

            if (shelfDef && shelfDef.getPeerSlot) {
                const peerId = shelfDef.getPeerSlot(slotId);
                if (peerId && currentSlots[peerId] && currentSlots[peerId].cardType === `(Occupied by Slot ${slotId})`) {
                    delete currentSlots[peerId];
                }
            }

            onUpdate({
                ...data,
                shelves: {
                    ...data.shelves,
                    [shelfId]: { ...data.shelves[shelfId], slots: currentSlots }
                }
            });
            setModalState(prev => ({ ...prev, isOpen: true }));
        } catch (error) {
            console.error('Crash in handleClearSlot:', error);
        }
    };

    const getSlotConfig = () => {
        if (!modalState.isOpen || !modalState.shelfId) return null;
        const shelfData = data.shelves[modalState.shelfId];
        return shelfData.slots[modalState.slotId];
    };

    return (
        <div className="space-y-8">
            {/* Header Controls */}
            <div className="flex flex-col sm:flex-row flex-wrap sm:items-end gap-4 mb-6">
                <div className="w-40 flex-none">
                    <label className="block text-sm font-semibold text-text-dim mb-1">CLLI</label>
                    <input
                        type="text"
                        value={data.clli}
                        onChange={handleClliChange}
                        placeholder="**INSERT CLLI**"
                        className="form-input w-full"
                        maxLength={12}
                    />
                </div>
                <div className="w-full sm:w-48">
                    <label className="block text-sm font-semibold text-text-dim mb-1">Shelves</label>
                    <select
                        value={data.numShelves || 1}
                        onChange={handleNumShelvesChange}
                        className="form-input w-full"
                    >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                            <option key={n} value={n}>{n} {n > 1 ? 'Shelves' : 'Shelf'}</option>
                        ))}
                    </select>
                </div>

                {locCtx.newF7Count > 0 && (
                    <div className="flex flex-wrap items-center gap-3 pb-1.5">
                        {locCtx.slottedOscmCount > 0 ? (
                            <span className="px-2.5 py-1 text-xs font-semibold rounded-md border border-teal-500/50 bg-teal-500/10 text-teal-800 dark:text-teal-300">
                                OSC configured in shelf slots ({locCtx.slottedOscmCount}× OSCM-PN)
                            </span>
                        ) : (
                            <>
                                <label className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-text-main cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={Boolean(data.oscEnabled)}
                                        onChange={(e) => handleLocationFieldChange('oscEnabled', e.target.checked)}
                                        className="h-4 w-4 accent-[#FB8429] rounded border-gray-500"
                                    />
                                    <span>Add Out-of-Band OSC (1x OSCM-PN)</span>
                                </label>
                                {data.oscEnabled && (
                                    <select
                                        value={data.oscPaths || 1}
                                        onChange={(e) => handleLocationFieldChange('oscPaths', parseInt(e.target.value, 10))}
                                        className="form-input w-48 py-1.5 text-xs"
                                    >
                                        <option value={1}>1 Path (1x SFP + OSFM)</option>
                                        <option value={2}>2 Paths (2x SFP + OSFM)</option>
                                    </select>
                                )}
                            </>
                        )}
                    </div>
                )}
            </div>

            {/* Dynamic Shelves Loop */}
            {Array.from({ length: data.numShelves || 1 }).map((_, i) => {
                const shelfId = (i + 1).toString();
                const shelfData = data.shelves && data.shelves[shelfId]
                    ? data.shelves[shelfId]
                    : { shelfNum: shelfId, size: '', isNewShelf: false, slots: {} };

                const isPassive = isPassiveShelf(shelfData.size);
                const buildSpec = shelfData.size ? SHELF_BUILD_SPECS[shelfData.size] : null;
                const isNew = Boolean(shelfData.isNewShelf);
                const hwResult = computeShelfHardware(shelfData, shelfId, locCtx, bomDatabase);
                const isHwExpanded = Boolean(expandedHwShelves[shelfId]);

                const linkedMasterShelf = locCtx.newF7MasterShelfId
                    ? data.shelves?.[locCtx.newF7MasterShelfId]
                    : null;
                const linkedMasterLabel = linkedMasterShelf
                    ? `Linked to Shelf ${linkedMasterShelf.shelfNum?.trim() || locCtx.newF7MasterShelfId} (New R7 Master)`
                    : '';

                const fillerLabel = buildSpec?.family === 'Passive'
                    ? ''
                    : (buildSpec?.family === 'F8'
                        ? `${hwResult.emptySlots}x F8/SC-TM Fillers`
                        : `${hwResult.emptySlots}x DM/5HU Fillers`);

                const hwSummaryText = isPassive
                    ? `1 shelf chassis included • Est. ${formatMoney(hwResult.hwTotal)}`
                    : `${hwResult.items.length} hardware lines • ${fillerLabel} • Est. ${formatMoney(hwResult.hwTotal)}${hwResult.hasTbd ? ' (+TBD items)' : ''}`;

                return (
                    <div
                        key={shelfId}
                        className="bg-gradient-to-b from-gray-200 to-gray-100 dark:from-black/30 dark:to-black/15 rounded-lg p-5 border border-gray-200 dark:border-border"
                        style={{ boxShadow: 'inset 0 4px 8px rgba(0,0,0,0.1), inset 0 2px 4px rgba(0,0,0,0.06)' }}
                    >
                        <h3 className="text-lg font-bold text-text-main mb-4 flex flex-wrap items-center gap-3 border-b border-border pb-2">
                            <span>Shelf {shelfId}</span>
                            {shelfData.size && isNew && (
                                <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-600 text-white">
                                    NEW {buildSpec?.model || shelfData.size} SHELF
                                </span>
                            )}
                            {shelfData.size && !isNew && isPassive && (
                                <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-sky-700 text-white">
                                    PASSIVE SHELF (EXISTING)
                                </span>
                            )}
                        </h3>

                        {/* Row 1: Familiar Shelf #, Shelf Size (+ Not sure?), and Shelf Action */}
                        <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-4">
                            <div>
                                <label className="block text-xs font-medium text-text-dim uppercase tracking-wider mb-1">Shelf #</label>
                                <input
                                    type="text"
                                    value={shelfData.shelfNum}
                                    onChange={(e) => handleShelfChange(shelfId, 'shelfNum', e.target.value)}
                                    placeholder="**INSERT SHELF #**"
                                    className="form-input w-40 bg-white dark:bg-input-bg"
                                />
                            </div>
                            <div>
                                <div className="flex items-center justify-between gap-2 mb-1">
                                    <label className="block text-xs font-medium text-text-dim uppercase tracking-wider">Shelf Size</label>
                                    <button
                                        type="button"
                                        onClick={() => setHelperModalState({ isOpen: true, shelfId })}
                                        className="text-xs font-semibold text-brand-link hover:underline cursor-pointer"
                                    >
                                        Not sure?
                                    </button>
                                </div>
                                <select
                                    value={shelfData.size}
                                    onChange={(e) => handleShelfChange(shelfId, 'size', e.target.value)}
                                    disabled={!shelfData.shelfNum}
                                    className="form-input w-56 bg-white dark:bg-input-bg"
                                >
                                    <option value="">{shelfData.shelfNum ? 'Select Size' : 'Enter Shelf # first'}</option>
                                    <option value="1HU">1HU Active (Slots 1-2)</option>
                                    <option value="1HU-PASSIVE">1HU Passive (Slots 1-4)</option>
                                    <option value="3HU">3HU (Slots 1-4)</option>
                                    <option value="7HU">7HU (Slots 3-18)</option>
                                    <option value="9HU">9HU (Slots 3-18)</option>
                                    <option value="12HU">12HU (Slots 1-20)</option>
                                </select>
                            </div>
                            {shelfData.size && (
                                <div>
                                    <label className="block text-xs font-medium text-text-dim uppercase tracking-wider mb-1">Shelf Action</label>
                                    <select
                                        value={isNew ? 'new' : 'existing'}
                                        onChange={(e) => handleShelfChange(shelfId, 'isNewShelf', e.target.value === 'new')}
                                        className="form-input w-56 bg-white dark:bg-input-bg"
                                    >
                                        <option value="existing">Modify Existing Shelf</option>
                                        <option value="new">Add New Shelf</option>
                                    </select>
                                </div>
                            )}
                        </div>

                        {/* Row 2: Shown ONLY when Add New Shelf and NOT Passive */}
                        {isNew && buildSpec && buildSpec.family !== 'Passive' && (
                            <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-end gap-4 mb-4 pt-3 border-t border-border">
                                {buildSpec.family === 'F7' ? (
                                    <>
                                        <div>
                                            <label className="block text-xs font-medium text-text-dim uppercase tracking-wider mb-1">Shelf Role</label>
                                            <select
                                                value={shelfData.role || 'master'}
                                                onChange={(e) => handleShelfChange(shelfId, 'role', e.target.value)}
                                                className="form-input w-64 bg-white dark:bg-input-bg text-xs"
                                            >
                                                <option value="master">Master Shelf (First at Site — +NCU-3)</option>
                                                <option value="expansion">Expansion Shelf (Existing Master — DM/2HU5)</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-text-dim uppercase tracking-wider mb-1">Power</label>
                                            <select
                                                value={shelfData.powerChoice || buildSpec.defaultPower}
                                                onChange={(e) => handleShelfChange(shelfId, 'powerChoice', e.target.value)}
                                                className="form-input w-56 bg-white dark:bg-input-bg text-xs"
                                            >
                                                {buildSpec.powerOptions.map(opt => (
                                                    <option key={opt.id} value={opt.id}>{opt.label}</option>
                                                ))}
                                            </select>
                                        </div>
                                        {(shelfData.role || 'master') === 'expansion' && (
                                            <label className="flex items-center gap-2 pb-2 text-xs font-semibold text-text-main cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={shelfData.includeExpansionLink !== false}
                                                    onChange={(e) => handleShelfChange(shelfId, 'includeExpansionLink', e.target.checked)}
                                                    className="h-4 w-4 accent-[#FB8429] rounded border-gray-500"
                                                />
                                                <span>Include F7 Expansion Link (2x 850nm SFPs + MM Jumpers)</span>
                                            </label>
                                        )}
                                    </>
                                ) : (
                                    <>
                                        <div>
                                            <label className="block text-xs font-medium text-text-dim uppercase tracking-wider mb-1">R7 Master Relationship</label>
                                            {locCtx.newF7MasterShelfId ? (
                                                <div className="px-3 py-2 text-xs rounded-md border border-border bg-surface text-text-main font-semibold">
                                                    {linkedMasterLabel}
                                                </div>
                                            ) : (
                                                <select
                                                    value={shelfData.r7MasterStatus || 'existing'}
                                                    onChange={(e) => handleShelfChange(shelfId, 'r7MasterStatus', e.target.value)}
                                                    className="form-input w-60 bg-white dark:bg-input-bg text-xs"
                                                >
                                                    <option value="existing">Existing R7 Master at Site</option>
                                                    <option value="none">None Yet (R7 Master Required)</option>
                                                </select>
                                            )}
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-text-dim uppercase tracking-wider mb-1">Power</label>
                                            <select
                                                value={shelfData.powerChoice || buildSpec.defaultPower}
                                                onChange={(e) => handleShelfChange(shelfId, 'powerChoice', e.target.value)}
                                                className="form-input w-56 bg-white dark:bg-input-bg text-xs"
                                            >
                                                {buildSpec.powerOptions.map(opt => (
                                                    <option key={opt.id} value={opt.id}>{opt.label}</option>
                                                ))}
                                            </select>
                                        </div>
                                        {shelfData.size === '12HU' && (
                                            <label className="flex items-center gap-2 pb-2 text-xs font-semibold text-text-main cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={Boolean(shelfData.isAdditionalSh12)}
                                                    onChange={(e) => handleShelfChange(shelfId, 'isAdditionalSh12', e.target.checked)}
                                                    className="h-4 w-4 accent-[#FB8429] rounded border-gray-500"
                                                />
                                                <span>2nd+ SH12 at site (uses SCM-2)</span>
                                            </label>
                                        )}
                                        <label className="flex items-center gap-2 pb-2 text-xs font-semibold text-text-main cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={Boolean(shelfData.includeRtu)}
                                                onChange={(e) => handleShelfChange(shelfId, 'includeRtu', e.target.checked)}
                                                className="h-4 w-4 accent-[#FB8429] rounded border-gray-500"
                                            />
                                            <span>Include Shelf RTU (TBD)</span>
                                        </label>
                                    </>
                                )}
                            </div>
                        )}

                        {/* Plain-English Inline Notices */}
                        {hwResult.notices.length > 0 && (
                            <div className="space-y-2 mb-3">
                                {hwResult.notices.map((notice, nIdx) => {
                                    if (notice.level === 'block') {
                                        return (
                                            <div key={nIdx} className="px-3 py-2 rounded-md border border-red-500/50 bg-red-500/10 text-red-700 dark:text-red-300 text-xs font-semibold flex items-start gap-2">
                                                <span>Stop:</span>
                                                <span>{notice.text}</span>
                                            </div>
                                        );
                                    }
                                    if (notice.level === 'warn') {
                                        return (
                                            <div key={nIdx} className="px-3 py-2 rounded-md border border-amber-500/50 bg-amber-500/10 text-amber-800 dark:text-amber-300 text-xs font-medium flex items-start gap-2">
                                                <span>Review:</span>
                                                <span>{notice.text}</span>
                                            </div>
                                        );
                                    }
                                    return (
                                        <div key={nIdx} className="px-3 py-2 rounded-md border border-sky-500/40 bg-sky-500/10 text-sky-800 dark:text-sky-200 text-xs font-medium flex items-start gap-2">
                                            <span>Tip:</span>
                                            <span>{notice.text}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        )}

                        {/* Shelf Diagram */}
                        {shelfData.size && (
                            <div key={shelfData.size} className="animate-pop-in">
                                <ShelfDiagram
                                    size={shelfData.size}
                                    slotsData={shelfData.slots}
                                    isNewShelf={isNew}
                                    onSlotClick={(slotId) => handleSlotClick(shelfId, slotId)}
                                />
                            </div>
                        )}

                        {/* Collapsible Auto-Included New Shelf Hardware Strip */}
                        {isNew && shelfData.size && (
                            <div className="mt-3 rounded-md border border-border bg-surface overflow-hidden">
                                <button
                                    type="button"
                                    onClick={() => toggleHwExpanded(shelfId)}
                                    className="w-full px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-text-main hover:bg-surface-dim/50 transition-colors cursor-pointer"
                                >
                                    <span>
                                        <strong>Auto-Included New Shelf Hardware:</strong> {hwSummaryText}
                                    </span>
                                    <span className="font-semibold text-brand-primary">
                                        {isHwExpanded ? 'Hide Parts ▲' : 'View Parts ▾'}
                                    </span>
                                </button>

                                {isHwExpanded && (
                                    <div className="border-t border-border overflow-x-auto">
                                        <table className="w-full text-left border-collapse text-xs">
                                            <thead className="bg-surface-dim text-text-dim">
                                                <tr>
                                                    <th className="px-2.5 py-1.5 font-semibold">Part / Module</th>
                                                    <th className="px-2.5 py-1.5 font-semibold">Vendor Part #</th>
                                                    <th className="px-2.5 py-1.5 font-semibold">SAP #</th>
                                                    <th className="px-2.5 py-1.5 text-right font-semibold">Qty</th>
                                                    <th className="px-2.5 py-1.5 text-right font-semibold">Unit Cost</th>
                                                    <th className="px-2.5 py-1.5 text-right font-semibold">Extended</th>
                                                    <th className="px-2.5 py-1.5 font-semibold">Rule / Note</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-border">
                                                {hwResult.items.map((item) => {
                                                    const ext = item.price == null ? null : item.price * item.qty;
                                                    const isZeroLegacy = item.price != null && (item.priceStatus === 'ZERO_UNPRICED' || item.price === 0);
                                                    const isTbd = item.price == null;
                                                    return (
                                                        <tr key={item.itemKey}>
                                                            <td className="px-2.5 py-1.5 font-mono text-text-main font-semibold">
                                                                <span>{item.item}</span>
                                                                {item.installLocation && (
                                                                    <span className="ml-1.5 px-1.5 py-0.5 rounded bg-sky-600 text-white font-sans text-[10px] font-bold">
                                                                        Install in {item.installLocation}
                                                                    </span>
                                                                )}
                                                                {isZeroLegacy && (
                                                                    <span className="ml-1.5 px-1.5 py-0.5 rounded bg-amber-600 text-white font-sans text-[10px] font-bold">
                                                                        $0 Legacy
                                                                    </span>
                                                                )}
                                                                {isTbd && (
                                                                    <span className="ml-1.5 px-1.5 py-0.5 rounded bg-red-600 text-white font-sans text-[10px] font-bold">
                                                                        TBD
                                                                    </span>
                                                                )}
                                                            </td>
                                                            <td className="px-2.5 py-1.5 font-mono text-text-dim">{item.partNumber}</td>
                                                            <td className="px-2.5 py-1.5 font-mono text-text-dim">{item.sap}</td>
                                                            <td className="px-2.5 py-1.5 text-right font-mono font-bold text-text-main">{item.qty}</td>
                                                            <td className="px-2.5 py-1.5 text-right font-mono text-text-main">{formatMoney(item.price)}</td>
                                                            <td className="px-2.5 py-1.5 text-right font-mono font-semibold text-text-main">{formatMoney(ext)}</td>
                                                            <td className="px-2.5 py-1.5 text-text-dim">{item.note}</td>
                                                        </tr>
                                                    );
                                                })}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                );
            })}

            <SlotConfigModal
                mirrorSourceData={mirrorSourceData}
                bomDatabase={bomDatabase}
                isOpen={modalState.isOpen}
                onClose={() => setModalState({ ...modalState, isOpen: false })}
                shelfSize={modalState.shelfSize}
                slotId={modalState.slotId}
                isNewShelf={Boolean(data.shelves[modalState.shelfId]?.isNewShelf)}
                currentConfig={getSlotConfig()}
                slotsData={data.shelves[modalState.shelfId]?.slots || {}}
                onSave={handleSaveSlot}
                onClear={handleClearSlot}
            />

            <ShelfSizingHelperModal
                isOpen={helperModalState.isOpen}
                onClose={() => setHelperModalState({ isOpen: false, shelfId: null })}
                onApply={handleApplyHelper}
            />
        </div>
    );
}
