import React from 'react';
import { shelfDefinitions } from '../data/r7Data';
import clsx from 'clsx';

export default function ShelfDiagram({ size, shelfLetter, slotsData, onSlotClick }) {
    if (!size || !shelfDefinitions[size]) return null;

    const renderSlot = (slotId, additionalClasses = '', style = {}) => {
        const cardData = slotsData[slotId];
        const cardName = cardData ? (cardData.cardType || '') : '';
        const isConfigured = !!cardName;
        const isOccupied = cardName && cardName.startsWith && cardName.startsWith('(Occupied');

        // Display Name: Remove "Occupied..." text for the blocker, keep real name for card
        // Actually for occupied, maybe show nothing or "Linked"
        const displayName = isOccupied ? '' : cardName;

        return (
            <div
                key={slotId}
                className={clsx(
                    "relative border rounded-sm cursor-pointer flex items-center justify-center transition-all p-1 text-center text-[10px] leading-tight font-semibold min-h-[80px]",
                    !isConfigured && "hover:border-brand-secondary hover:bg-brand-secondary/10 dark:hover:bg-brand-accent/20 dark:hover:border-brand-accent",
                    isConfigured && !isOccupied
                        ? "bg-brand-secondary text-white border-brand-dark shadow-md"
                        : isOccupied
                            ? "bg-brand-secondary/50 text-white/50 border-brand-dark border-dashed opacity-75 cursor-not-allowed" // Blocked visual
                            : "bg-gray-300 dark:bg-white/5 border-gray-400 dark:border-gray-600 text-text-dim border-dashed",
                    additionalClasses
                )}
                style={style}
                onClick={!isOccupied ? () => onSlotClick(slotId) : undefined}
                title={cardName || `Slot ${slotId}`}
            >
                {/* Vertical text for better fit on narrow slots */}
                <span className={clsx("pointer-events-none", displayName.length > 5 ? "[writing-mode:vertical-lr] rotate-180" : "")}>
                    {displayName || `Slot ${slotId}`}
                </span>
            </div>
        );
    };

    if (size === '1HU') {
        return (
            <div className="flex border border-border rounded-lg p-3 bg-surface-dim bg-opacity-30 space-x-3">
                {/* Power */}
                <div className="w-12 bg-gray-600 dark:bg-gray-700 rounded mr-2 flex items-center justify-center text-xs text-white dark:text-gray-400 font-bold writing-v-lr border border-gray-500 dark:border-gray-600">
                    PWR
                </div>

                {/* A/B Column */}
                <div className="flex flex-col w-12 mr-2 space-y-2">
                    <div className="flex-1 border border-gray-500 dark:border-gray-600 bg-gray-600/50 dark:bg-gray-700/50 rounded flex items-center justify-center text-text-main font-medium">B</div>
                    <div className="flex-1 border border-gray-500 dark:border-gray-600 bg-gray-600/50 dark:bg-gray-700/50 rounded flex items-center justify-center text-text-main font-medium">A</div>
                </div>

                {/* Slots */}
                <div className="flex-1 flex flex-col space-y-2">
                    {renderSlot('2', 'flex-1')}
                    {renderSlot('1', 'flex-1')}
                </div>
            </div>
        );
    }

    if (size === '3HU') {
        return (
            <div className="flex flex-col border border-border rounded-lg p-3 bg-surface-dim bg-opacity-30 space-y-1">
                {/* 3HU slots are vertical stack. ID 5 at top, 1 at bottom */}
                {[5, 4, 3, 2, 1].map(i => {
                    const slotId = i.toString();
                    return (
                        <div key={slotId} className="flex items-center">
                            {renderSlot(slotId, 'flex-1 !min-h-0 !h-[30px] !p-0 overflow-hidden border-solid border')}
                            <span className="ml-3 w-4 text-xs font-medium text-text-dim">{slotId}</span>
                        </div>
                    );
                })}
            </div>
        );
    }

    if (size === '7HU' || size === '9HU') {
        const slots = [];
        for (let i = 3; i <= 18; i++) slots.push(i.toString());

        return (
            <div className="flex border border-border rounded-lg p-3 bg-surface-dim bg-opacity-30 overflow-x-auto custom-scrollbar pb-4">
                {/* Left PSU/Mgmt */}
                <div className="flex-none w-20 flex flex-col mr-2 space-y-2">
                    <div className="flex justify-around mb-1 text-xs font-medium text-text-dim"><span>1</span><span>2</span></div>
                    <div className="flex-1 bg-gray-600 dark:bg-gray-700 rounded flex items-center justify-center text-white dark:text-gray-400 font-bold border border-gray-500 dark:border-gray-600">PSU</div>
                </div>

                {/* Slots 3-18 */}
                {slots.map(slotId => (
                    <div key={slotId} className="flex-1 min-w-[60px] flex flex-col mx-0.5">
                        <span className="text-center text-xs font-medium mb-1 text-text-dim">{slotId}</span>
                        <div className="flex-1 flex flex-col">
                            {renderSlot(slotId, 'h-full')}
                        </div>
                    </div>
                ))}

                {/* Right PSU/Mgmt */}
                <div className="flex-none w-20 flex flex-col ml-2 space-y-2">
                    <div className="flex justify-around mb-1 text-xs font-medium text-text-dim"><span>19</span><span>20</span></div>
                    <div className="flex-1 bg-gray-600 dark:bg-gray-700 rounded flex items-center justify-center text-white dark:text-gray-400 font-bold border border-gray-500 dark:border-gray-600">PSU</div>
                </div>
            </div>
        );
    }

    return null;
}
