import React, { useState } from 'react';
import ShelfDiagram from './ShelfDiagram';
import SlotConfigModal from './SlotConfigModal';
import { shelfDefinitions, twoSlotCards } from '../data/r7Data';

export default function LocationForm({ index, data, onUpdate }) {
    const [modalState, setModalState] = useState({ isOpen: false, shelf: null, slotId: null, shelfSize: null });

    const handleClliChange = (e) => {
        onUpdate({ ...data, clli: e.target.value });
    };

    const handleSecondShelfToggle = (e) => {
        onUpdate({ ...data, secondShelf: e.target.checked });
    };

    const handleShelfChange = (shelfLetter, field, value) => {
        const shelfKey = `shelf${shelfLetter}`;
        const prevShelf = data[shelfKey];
        const newShelf = { ...prevShelf, [field]: value };
        if (field === 'size' && value !== prevShelf.size) {
            newShelf.slots = {}; // Reset slots on size change to avoid ghost data
        }

        onUpdate({ ...data, [shelfKey]: newShelf });
    };

    const handleSlotClick = (shelfLetter, slotId) => {
        const shelfKey = `shelf${shelfLetter}`;
        const shelf = data[shelfKey];
        if (!shelf.shelfNum || !shelf.size) return;

        setModalState({
            isOpen: true,
            shelf: shelfLetter,
            slotId: slotId,
            shelfSize: shelf.size
        });
    };

    const handleSaveSlot = (config) => {
        const { shelf, slotId, shelfSize } = modalState;
        const shelfKey = `shelf${shelf}`;
        const currentSlots = { ...data[shelfKey].slots };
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
            [shelfKey]: { ...data[shelfKey], slots: currentSlots }
        });
        setModalState({ isOpen: false, shelf: null, slotId: null, shelfSize: null });
    };

    const handleClearSlot = () => {
        const { shelf, slotId, shelfSize } = modalState;
        const shelfKey = `shelf${shelf}`;
        const currentSlots = { ...data[shelfKey].slots };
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
            [shelfKey]: { ...data[shelfKey], slots: currentSlots }
        });
        setModalState({ isOpen: false, shelf: null, slotId: null, shelfSize: null });
    };

    const getSlotConfig = () => {
        if (!modalState.isOpen || !modalState.shelf) return null;
        const shelfData = data[`shelf${modalState.shelf}`];
        return shelfData.slots[modalState.slotId];
    };

    return (
        <div className="space-y-8">
            {/* CLLI */}
            <div className="mb-6">
                <label className="block text-sm font-semibold text-text-dim mb-1">CLLI</label>
                <input
                    type="text"
                    value={data.clli}
                    onChange={handleClliChange}
                    placeholder="Enter CLLI"
                    className="form-input w-full sm:w-1/2"
                />
            </div>

            {/* Shelf A */}
            <div className="bg-surface dark:bg-black/20 rounded-lg p-5 border border-border bg-opacity-50 shadow-sm">
                <h3 className="text-lg font-bold text-text-main mb-4 flex items-center border-b border-border pb-2">
                    Shelf A
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                        <label className="block text-xs font-medium text-text-dim uppercase tracking-wider mb-1">Shelf #</label>
                        <input
                            type="text"
                            value={data.shelfA.shelfNum}
                            onChange={(e) => handleShelfChange('A', 'shelfNum', e.target.value)}
                            placeholder="e.g. 1"
                            className="form-input"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-text-dim uppercase tracking-wider mb-1">Shelf Size</label>
                        <select
                            value={data.shelfA.size}
                            onChange={(e) => handleShelfChange('A', 'size', e.target.value)}
                            disabled={!data.shelfA.shelfNum}
                            className="form-input"
                        >
                            <option value="">{data.shelfA.shelfNum ? 'Select Size' : 'Enter Shelf # first'}</option>
                            <option value="1HU">1HU (Slots 1-2)</option>
                            <option value="3HU">3HU (Slots 1-5)</option>
                            <option value="7HU">7HU (Slots 1-20)</option>
                            <option value="9HU">9HU (Slots 1-20)</option>
                        </select>
                    </div>
                </div>

                {data.shelfA.size && (
                    <ShelfDiagram
                        size={data.shelfA.size}
                        shelfLetter="A"
                        slotsData={data.shelfA.slots}
                        onSlotClick={(id) => handleSlotClick('A', id)}
                    />
                )}
            </div>

            {/* Second Shelf Toggle */}
            <div className="flex items-center my-6">
                <input
                    id="secondShelfToggle"
                    type="checkbox"
                    checked={data.secondShelf}
                    onChange={handleSecondShelfToggle}
                    className="h-4 w-4 text-brand-primary focus:ring-brand-primary border-gray-300 rounded"
                />
                <label htmlFor="secondShelfToggle" className="ml-2 block text-sm font-medium text-text-dim">
                    Add 2nd Shelf (Shelf B)
                </label>
            </div>

            {/* Shelf B */}
            {data.secondShelf && (
                <div className="bg-surface dark:bg-black/20 rounded-lg p-5 border border-border bg-opacity-50 shadow-sm">
                    <h3 className="text-lg font-bold text-text-main mb-4 flex items-center border-b border-border pb-2">
                        Shelf B
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block text-xs font-medium text-text-dim uppercase tracking-wider mb-1">Shelf #</label>
                            <input
                                type="text"
                                value={data.shelfB.shelfNum}
                                onChange={(e) => handleShelfChange('B', 'shelfNum', e.target.value)}
                                placeholder="e.g. 2"
                                className="form-input"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-text-dim uppercase tracking-wider mb-1">Shelf Size</label>
                            <select
                                value={data.shelfB.size}
                                onChange={(e) => handleShelfChange('B', 'size', e.target.value)}
                                disabled={!data.shelfB.shelfNum}
                                className="form-input"
                            >
                                <option value="">{data.shelfB.shelfNum ? 'Select Size' : 'Enter Shelf # first'}</option>
                                <option value="1HU">1HU (Slots 1-2)</option>
                                <option value="3HU">3HU (Slots 1-5)</option>
                                <option value="7HU">7HU (Slots 1-20)</option>
                                <option value="9HU">9HU (Slots 1-20)</option>
                            </select>
                        </div>
                    </div>

                    {data.shelfB.size && (
                        <ShelfDiagram
                            size={data.shelfB.size}
                            shelfLetter="B"
                            slotsData={data.shelfB.slots}
                            onSlotClick={(id) => handleSlotClick('B', id)}
                        />
                    )}
                </div>
            )}

            <SlotConfigModal
                isOpen={modalState.isOpen}
                onClose={() => setModalState({ ...modalState, isOpen: false })}
                shelfSize={modalState.shelfSize}
                slotId={modalState.slotId}
                currentConfig={getSlotConfig()}
                onSave={handleSaveSlot}
                onClear={handleClearSlot}
            />
        </div>
    );
}
