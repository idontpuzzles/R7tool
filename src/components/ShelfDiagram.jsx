import React from 'react';
import { shelfDefinitions } from '../data/r7Data';
import clsx from 'clsx';

export default function ShelfDiagram({ size, shelfLetter, slotsData, onSlotClick }) {
    if (!size || !shelfDefinitions[size]) return null;

    const renderSlot = (slotId, additionalClasses = '', style = {}, textConfig = {}) => {
        const cardData = slotsData[slotId];
        const cardName = cardData ? (cardData.cardType || '') : '';
        const isConfigured = !!cardName;
        const isOccupied = cardName && cardName.startsWith && cardName.startsWith('(Occupied');

        // Display Name: Remove "Occupied..." text for the blocker, keep real name for card
        const displayName = isOccupied ? '' : cardName;

        const { orientation = 'auto', textSize = 'text-[10px]' } = textConfig;

        // Auto-rotation logic: if auto and long name, rotate. If forced horizontal, don't.
        const shouldRotate = orientation === 'vertical' || (orientation === 'auto' && displayName.length > 5);

        return (
            <div
                key={slotId}
                className={clsx(
                    "relative border rounded-sm cursor-pointer flex items-center justify-center p-1 text-center leading-tight font-semibold min-h-[80px]",
                    textSize,
                    isConfigured && !isOccupied
                        ? "slot-configured text-white"
                        : isOccupied
                            ? "slot-occupied text-white/50 cursor-not-allowed"
                            : "slot-empty text-gray-600 dark:text-gray-400",
                    additionalClasses
                )}
                style={style}
                onClick={!isOccupied ? () => onSlotClick(slotId) : undefined}
                title={cardName || `Slot ${slotId}`}
            >
                {/* Text Orientation */}
                <span className={clsx("pointer-events-none", shouldRotate ? "[writing-mode:vertical-lr] rotate-180" : "")}>
                    {displayName || `Slot ${slotId}`}
                </span>
            </div>
        );
    };

    if (size === '1HU') {
        const slotOptions = { orientation: 'horizontal', textSize: 'text-sm font-bold' };
        return (
            <div className="flex border-2 border-black bg-gray-200 select-none p-1 shadow-xl shadow-black/40 ring-1 ring-white/50 ring-offset-0">
                {/* PSU - Full height on left */}
                <div className="w-[120px] border-r-2 border-black flex items-center justify-center bg-white">
                    <span className="text-sm font-bold text-black">PSU</span>
                </div>

                {/* Slot A/B Labels Column */}
                <div className="flex flex-col w-[180px] border-r-2 border-black">
                    <div className="flex-1 border-b-2 border-black flex items-center justify-center bg-gray-100">
                        <span className="text-sm font-medium text-black">Slot B</span>
                    </div>
                    <div className="flex-1 flex items-center justify-center bg-gray-100">
                        <span className="text-sm font-medium text-black">Slot A</span>
                    </div>
                </div>

                {/* Slots 1 & 2 Column */}
                <div className="flex-1 flex flex-col p-1">
                    <div className="flex-1 border-b border-gray-300 flex items-center justify-center p-1">
                        {renderSlot('2', 'h-full w-full min-h-[35px] rounded-sm border-2 border-black', {}, slotOptions)}
                    </div>
                    <div className="flex-1 flex items-center justify-center p-1">
                        {renderSlot('1', 'h-full w-full min-h-[35px] rounded-sm border-2 border-black', {}, slotOptions)}
                    </div>
                </div>
            </div>
        );
    }

    if (size === '3HU') {
        const slotOptions = { orientation: 'horizontal', textSize: 'text-sm font-bold' };
        return (
            <div className="flex border-2 border-black bg-gray-200 select-none p-1 shadow-xl shadow-black/40 ring-1 ring-white/50 ring-offset-0">
                {/* CEM-7 - Full height on left */}
                <div className="w-[160px] border-r-2 border-black flex items-center justify-center bg-white">
                    <span className="text-sm font-bold text-black [writing-mode:vertical-lr] rotate-180">CEM-7</span>
                </div>

                {/* Center Section */}
                <div className="flex-1 flex flex-col">
                    {/* Empty space at top (about 2 slot heights) */}
                    <div className="h-[70px]"></div>

                    {/* Slots 4, 3, 2, 1 stacked */}
                    <div className="flex-1 flex flex-col space-y-1 px-2 py-1">
                        {[4, 3, 2, 1].map(i => {
                            const slotId = i.toString();
                            return (
                                <div key={slotId} className="flex items-center">
                                    <div className="flex-1">
                                        {renderSlot(slotId, 'w-full min-h-[35px] rounded-none border-2 border-black', {}, slotOptions)}
                                    </div>
                                    <span className="ml-2 w-4 text-xs font-bold text-black">{slotId}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* FAN - Full height on right */}
                <div className="w-[160px] border-l-2 border-black flex items-center justify-center bg-white">
                    <span className="text-sm font-bold text-black [writing-mode:vertical-lr] rotate-180">FAN</span>
                </div>
            </div>
        );
    }

    if (size === '12HU') {
        const slotOptions = { orientation: 'vertical', textSize: 'text-xs font-bold' };
        const slots1to20 = [];
        for (let i = 1; i <= 20; i++) slots1to20.push(i.toString());

        return (
            <div className="flex flex-col border-2 border-black bg-gray-200 select-none p-2 shadow-xl shadow-black/40 ring-1 ring-white/50 ring-offset-0">
                {/* ADVA FSP 3000 Label */}
                <div className="mb-2">
                    <span className="text-sm font-handwriting italic font-bold text-black opacity-80">ADVA FSP 3000</span>
                </div>

                {/* FANS Section */}
                <div className="h-[50px] border-2 border-black bg-white flex items-center justify-center mb-1">
                    <span className="text-sm font-bold text-black">FANS</span>
                </div>

                {/* CEM-2 Section */}
                <div className="h-[35px] border-2 border-black bg-white flex items-center justify-center mb-2">
                    <span className="text-sm font-bold text-black">CEM-2</span>
                </div>

                {/* Main Slot Area */}
                <div className="flex mb-2">
                    {/* ECM-2 on left */}
                    <div className="w-[40px] border-2 border-black bg-white flex items-center justify-center mr-1">
                        <span className="text-xs font-bold text-black [writing-mode:vertical-lr] rotate-180">ECM-2</span>
                    </div>

                    {/* 20 Slots in a row */}
                    <div className="flex-1 flex space-x-[2px]">
                        {slots1to20.map(slotId => (
                            <div key={slotId} className="flex-1 flex flex-col">
                                <span className="text-[8px] font-bold text-black text-center mb-[2px]">{slotId}</span>
                                <div className="flex-1 min-h-[200px]">
                                    {renderSlot(slotId, 'h-full w-full min-h-0 rounded-none border-2 border-black', {}, slotOptions)}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Empty bar */}
                <div className="h-[40px] border-2 border-black bg-white mb-1"></div>

                {/* Power Supplies Section */}
                <div className="h-[60px] border-2 border-black bg-white flex items-center justify-center">
                    <span className="text-sm font-bold text-black">Power Supplies</span>
                </div>
            </div>
        );
    }

    if (size === '7HU' || size === '9HU') {
        const slots3to18 = [];
        for (let i = 3; i <= 18; i++) slots3to18.push(i.toString());

        return (
            <div className="flex flex-col border-2 border-black bg-gray-200 select-none p-1 shadow-xl shadow-black/40 ring-1 ring-white/50 ring-offset-0">
                {/* Top Section: ADVA Label & Slot Numbers */}
                <div className="flex flex-col mb-1">
                    {/* ADVA Label Container */}
                    <div className="pl-[70px] mb-1 flex items-center gap-2">
                        <div className="border-2 border-black rounded-lg px-4 py-2 inline-block bg-white shadow-sm">
                            <span className="text-xs font-handwriting italic font-bold text-black opacity-80">ADVA Fiber Service Platform</span>
                        </div>
                        <div className="border-2 border-black rounded-lg px-3 py-2 inline-block bg-brand-primary shadow-sm">
                            <span className="text-xs font-bold text-white">{size}</span>
                        </div>
                    </div>

                    {/* Slot Numbers Row */}
                    <div className="flex text-[10px] font-bold text-black border-b-2 border-black/20 pb-1">
                        {/* NCU/SCU area spacing (No labels) */}
                        <div className="flex-none w-[60px] flex justify-center"></div>

                        {/* Slot 1 & 2 (Left PSU) */}
                        <div className="flex-none w-[50px] flex justify-center">1</div>
                        <div className="flex-none w-[50px] flex justify-center">2</div>

                        {/* Slots 3-18 Numbers */}
                        {slots3to18.map(num => (
                            <div key={num} className="flex-1 text-center">{num}</div>
                        ))}

                        {/* Slots 19-20 (Right PSU) */}
                        <div className="flex-none w-[50px] flex justify-center">19</div>
                        <div className="flex-none w-[50px] flex justify-center">20</div>
                    </div>
                </div>

                {/* Main Shelf Layout */}
                <div className="flex bg-gray-200 h-[350px]">
                    {/* Col 0: NCU / SCU (Far Left - Unnumbered) - Width 60px */}
                    <div className="flex-none w-[60px] flex flex-col border-r-2 border-black py-2 px-1 space-y-2 bg-gray-200">
                        {/* NCU */}
                        <div className="h-1/2 border-2 border-black rounded p-1 flex items-center justify-center bg-white">
                            <span className="text-xs font-bold text-black -rotate-90 whitespace-nowrap">NCU</span>
                            {/* Handle */}
                            <div className="absolute right-1 w-1 h-8 bg-gray-300 border border-black rounded-sm"></div>
                        </div>
                        {/* SCU */}
                        <div className="h-1/2 border-2 border-black rounded p-1 flex items-center justify-center bg-white">
                            <span className="text-xs font-bold text-black -rotate-90 whitespace-nowrap">SCU</span>
                        </div>
                    </div>

                    {/* Col 1: Left PSU (Slots 1-2) - Width 100px */}
                    <div className="flex-none w-[100px] border-r-2 border-black relative flex items-center justify-center bg-white">
                        <span className="text-xl font-bold text-black rotate-0">PSU</span>
                        {/* Visual handle at bottom */}
                        <div className="absolute bottom-1 w-[80px] h-2 border-2 border-black rounded-sm bg-gray-100"></div>
                    </div>

                    {/* Col 2: Card Slots 3-18 */}
                    <div className="flex-1 flex bg-gray-200">
                        {slots3to18.map((slotId, index) => {
                            const cardData = slotsData[slotId];
                            const cardName = cardData ? (cardData.cardType || '') : '';
                            const isOccupied = cardName && cardName.startsWith && cardName.startsWith('(Occupied');

                            // If this slot is occupied by a 2-slot card from the left, don't render it (it's covered)
                            if (isOccupied) return null;

                            // Check if NEXT slot is occupied (meaning this is a 2-slot card start)
                            const nextSlotId = (parseInt(slotId) + 1).toString();
                            const nextCardData = slotsData[nextSlotId];
                            const nextCardName = nextCardData ? (nextCardData.cardType || '') : '';
                            const isNextOccupied = nextCardName && nextCardName.startsWith && nextCardName.startsWith('(Occupied');

                            // Determine width class: flex-[2] (double) if 2-slot, flex-1 (single) otherwise
                            const flexClass = isNextOccupied ? 'flex-[2]' : 'flex-1';

                            // Determine highlight class for configured cards
                            const isConfigured = !!cardName;
                            const highlightClass = isConfigured && !isOccupied ? "bg-[#0C9ED9] hover:bg-[#0a8bc0] text-white border-[#0879a6]" : "bg-white hover:bg-gray-100 text-black";

                            return (
                                <div key={slotId} className={`${flexClass} border-r-2 border-black last:border-r-0 flex flex-col p-[2px]`}>
                                    {renderSlot(slotId, `h-full border-2 rounded-none !min-h-0 ${highlightClass}`, {}, { orientation: 'vertical', textSize: 'text-sm font-bold' })}
                                </div>
                            );
                        })}
                    </div>

                    {/* Col 3: Right PSU (Slots 19-20) - Width 100px */}
                    <div className="flex-none w-[100px] border-l-2 border-black relative flex items-center justify-center bg-white">
                        <span className="text-xl font-bold text-black rotate-0">PSU</span>
                        {/* Visual handle at bottom */}
                        <div className="absolute bottom-1 w-[80px] h-2 border-2 border-black rounded-sm bg-gray-100"></div>
                    </div>
                </div>

                {/* Bottom Frame / Tray */}
                <div className="h-12 border-t-2 border-black bg-gray-200 mt-0"></div>
            </div>
        );
    }

    return null;
}
