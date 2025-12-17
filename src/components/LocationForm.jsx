import React, { useState } from 'react';
import ShelfDiagram from './ShelfDiagram';
import SlotConfigModal from './SlotConfigModal';
import { shelfDefinitions, twoSlotCards } from '../data/r7Data';

export default function LocationForm({ index, data, mirrorSourceData, onUpdate }) {
    const [modalState, setModalState] = useState({ isOpen: false, shelfId: null, slotId: null, shelfSize: null });

    const handleClliChange = (e) => {
        onUpdate({ ...data, clli: e.target.value });
    };

    const handleNumShelvesChange = (e) => {
        const num = parseInt(e.target.value);
        // Initialize new shelves if they don't exist
        const newShelves = { ...data.shelves };
        for (let i = 1; i <= num; i++) {
            if (!newShelves[i]) {
                newShelves[i] = { shelfNum: '', size: '', slots: {} };
            }
        }
        onUpdate({ ...data, numShelves: num, shelves: newShelves });
    };

    const handleShelfChange = (shelfId, field, value) => {
        const prevShelf = data.shelves[shelfId];
        const newShelf = { ...prevShelf, [field]: value };
        if (field === 'size' && value !== prevShelf.size) {
            newShelf.slots = {}; // Reset slots on size change
        }

        onUpdate({
            ...data,
            shelves: { ...data.shelves, [shelfId]: newShelf }
        });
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
                ...data, // Ensure we preserve other location data
                shelves: {
                    ...data.shelves,
                    [shelfId]: { ...data.shelves[shelfId], slots: currentSlots }
                }
            });
            // Explicitly force modal to stay open
            setModalState(prev => ({ ...prev, isOpen: true }));
        } catch (error) {
            console.error('Crash in handleClearSlot:', error);
            // Optionally close modal or show error state, but let's try to keep it open or just log
            // For now, prevent unmount by catching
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
            <div className="flex flex-col sm:flex-row sm:items-end gap-4 mb-6">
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
            </div>

            {/* Dynamic Shelves Loop */}
            {Array.from({ length: data.numShelves || 1 }).map((_, i) => {
                const shelfId = (i + 1).toString();
                const shelfData = data.shelves && data.shelves[shelfId]
                    ? data.shelves[shelfId]
                    : { shelfNum: shelfId, size: '', slots: {} }; // Fallback

                return (
                    <div key={shelfId} className="bg-gradient-to-b from-gray-200 to-gray-100 dark:from-black/30 dark:to-black/15 rounded-lg p-5 border border-gray-200 dark:border-border" style={{ boxShadow: 'inset 0 4px 8px rgba(0,0,0,0.1), inset 0 2px 4px rgba(0,0,0,0.06)' }}>
                        <h3 className="text-lg font-bold text-text-main mb-4 flex items-center border-b border-border pb-2">
                            Shelf {shelfId}
                        </h3>
                        <div className="flex flex-col sm:flex-row gap-4 mb-4">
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
                                <label className="block text-xs font-medium text-text-dim uppercase tracking-wider mb-1">Shelf Size</label>
                                <select
                                    value={shelfData.size}
                                    onChange={(e) => handleShelfChange(shelfId, 'size', e.target.value)}
                                    disabled={!shelfData.shelfNum}
                                    className="form-input w-40 bg-white dark:bg-input-bg"
                                >
                                    <option value="">{shelfData.shelfNum ? 'Select Size' : 'Enter Shelf # first'}</option>
                                    <option value="1HU">1HU (Slots 1-2)</option>
                                    <option value="3HU">3HU (Slots 1-4)</option>
                                    <option value="7HU">7HU (Slots 3-18)</option>
                                    <option value="9HU">9HU (Slots 3-18)</option>
                                    <option value="12HU">12HU (Slots 1-20)</option>
                                </select>
                            </div>
                        </div>

                        {shelfData.size && (
                            <div key={shelfData.size} className="animate-pop-in">
                                <ShelfDiagram
                                    size={shelfData.size}
                                    shelfLetter={shelfId} // Changed from letter to ID
                                    slotsData={shelfData.slots}
                                    onSlotClick={(slotId) => handleSlotClick(shelfId, slotId)}
                                />
                            </div>
                        )}
                    </div>
                );
            })}

            <SlotConfigModal
                mirrorSourceData={mirrorSourceData}
                isOpen={modalState.isOpen}
                onClose={() => setModalState({ ...modalState, isOpen: false })}
                shelfSize={modalState.shelfSize}
                slotId={modalState.slotId}
                currentConfig={getSlotConfig()}
                slotsData={data.shelves[modalState.shelfId]?.slots || {}}
                onSave={handleSaveSlot}
                onClear={handleClearSlot}
            />
        </div>
    );
}
