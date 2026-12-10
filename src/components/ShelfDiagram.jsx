import React from 'react';
import { shelfDefinitions, isPassiveShelf, isCommonCard, isAmplifierCard, isDcmCard } from '../data/r7Data';
import { shelfLayouts, cardImages } from '../data/shelfLayouts';
import clsx from 'clsx';

function getModuleColorClass(cardName, isDecom) {
    if (isDecom) {
        return 'bg-gradient-to-b from-[#DC2626] to-[#991B1B] hover:from-[#EF4444] hover:to-[#B91C1C] border border-[#7F1D1D] text-white';
    }
    if (isCommonCard(cardName)) {
        return 'bg-gradient-to-b from-[#0F766E] to-[#115E59] hover:from-[#14B8A6] hover:to-[#0F766E] border border-[#134E4A] text-white';
    }
    if (isAmplifierCard(cardName)) {
        return 'bg-gradient-to-b from-[#6D28D9] to-[#4C1D95] hover:from-[#7C3AED] hover:to-[#5B21B6] border border-[#3B0764] text-white';
    }
    if (isDcmCard(cardName)) {
        return 'bg-gradient-to-b from-[#475569] to-[#334155] hover:from-[#64748B] hover:to-[#475569] border border-[#1E293B] text-white';
    }
    return 'bg-gradient-to-b from-[#1E6CE0] to-[#1346A8] hover:from-[#257AF0] hover:to-[#1854C4] border border-[#0D2F73] text-white';
}

export default function ShelfDiagram({ size, slotsData = {}, isNewShelf = false, onSlotClick }) {
    if (!size || !shelfDefinitions[size]) return null;

    if (isPassiveShelf(size) && !shelfLayouts[size]) {
        const passiveSlotRows = [
            ['2', '4'],
            ['1', '3']
        ];

        const renderPassiveSlot = (slotId) => {
            const cardData = slotsData[slotId];
            const cardName = cardData ? (cardData.cardType || '') : '';
            const isConfigured = Boolean(cardName);
            const isDecom = Boolean(cardData?.isDecom);
            const cardImage = isConfigured ? cardImages[cardName] : null;
            const slotTitle = isConfigured
                ? `${cardName}${isDecom ? ' [DECOM]' : ''} — Slot ${slotId}`
                : `Slot ${slotId}`;

            const handleKeyDown = (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSlotClick(slotId);
                }
            };

            if (!isConfigured) {
                return (
                    <div
                        key={slotId}
                        role="button"
                        tabIndex={0}
                        aria-label={slotTitle}
                        title={slotTitle}
                        onClick={() => onSlotClick(slotId)}
                        onKeyDown={handleKeyDown}
                        className="relative h-10 bg-sky-400/25 hover:bg-sky-400/45 border border-sky-500/70 hover:border-sky-600 rounded-[2px] cursor-pointer group flex items-center justify-center transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    >
                        <span className="bg-slate-900/80 group-hover:bg-slate-950 text-white text-xs font-bold px-2.5 py-0.5 rounded shadow-sm border border-white/60 leading-none pointer-events-none whitespace-nowrap transition-colors duration-150">
                            Slot {slotId}
                        </span>
                    </div>
                );
            }

            return (
                <div
                    key={slotId}
                    role="button"
                    tabIndex={0}
                    aria-label={slotTitle}
                    title={slotTitle}
                    onClick={() => onSlotClick(slotId)}
                    onKeyDown={handleKeyDown}
                    className={clsx(
                        'relative h-10 opacity-100 rounded-[2px] cursor-pointer overflow-hidden flex items-center justify-center text-center leading-tight hover:ring-2 hover:ring-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-shadow duration-150',
                        cardImage
                            ? clsx('bg-[#EBECEE] group', isDecom && 'ring-2 ring-inset ring-[#DC2626]')
                            : clsx('px-2', getModuleColorClass(cardName, isDecom))
                    )}
                >
                    {cardImage ? (
                        <>
                            <img
                                src={cardImage.src}
                                alt={cardName}
                                className="block w-full h-full object-fill pointer-events-none select-none"
                                draggable={false}
                            />
                            {isDecom && (
                                <span className="pointer-events-none absolute top-1 right-1 z-10 bg-[#450A0A] text-[#FEF2F2] border border-[#FCA5A5] text-[9px] font-extrabold px-1 py-0.5 rounded-sm leading-none uppercase shadow">
                                    DECOM
                                </span>
                            )}
                            <span className="pointer-events-none absolute z-20 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 bg-slate-950 text-white border border-white/75 text-[10px] font-bold px-1.5 py-0.5 rounded shadow-md whitespace-nowrap">
                                {cardName}
                            </span>
                        </>
                    ) : (
                        <div className="pointer-events-none flex items-center justify-center gap-2 min-w-0">
                            {isDecom && (
                                <span className="bg-[#450A0A] text-[#FEF2F2] border border-[#FCA5A5] text-[9px] font-extrabold px-1 py-0.5 rounded-sm leading-none uppercase flex-none">
                                    DECOM
                                </span>
                            )}
                            <span className="font-bold text-xs tracking-tight truncate">
                                {cardName}
                            </span>
                        </div>
                    )}
                </div>
            );
        };

        return (
            <div className="w-full max-w-[1024px] mx-auto select-none">
                <div className="relative flex items-stretch rounded-md border border-gray-400 dark:border-gray-600 shadow-xl shadow-black/40 bg-[#DFDFE2] overflow-hidden">
                    {/* Left 19" Rack Ear */}
                    <div className="w-7 sm:w-9 flex-none border-r border-gray-400 bg-[#D7D7DA] flex flex-col justify-between items-center py-2.5">
                        <div className="w-3.5 h-2 rounded-full bg-white border border-gray-400" />
                        <div className="w-3.5 h-2 rounded-full bg-white border border-gray-400" />
                    </div>

                    {/* Left Passive Chassis Nameplate */}
                    <div className="w-36 sm:w-48 flex-none border-r border-gray-400 bg-[#E6E6E9] px-2.5 py-2 flex flex-col justify-center">
                        <div className="flex items-center gap-1.5">
                            <span className="text-xs font-extrabold tracking-wide text-[#B91C1C]">ADVA</span>
                            <span className="text-[10px] font-semibold text-gray-600 uppercase">Passive</span>
                        </div>
                        <div className="text-[11px] font-mono font-bold text-gray-800 truncate mt-0.5">
                            SH1HU/PASSIVE/FT
                        </div>
                        {isNewShelf && (
                            <span className="mt-1 self-start bg-[#059669] text-white border border-[#047857] text-[9px] font-extrabold px-1.5 py-0.5 rounded-sm leading-none uppercase">
                                NEW
                            </span>
                        )}
                    </div>

                    {/* 2x2 Half-Width Traffic/Passive Bay Area */}
                    <div className="flex-1 p-1.5 bg-[#C8C9CD] grid grid-cols-2 gap-1.5">
                        {passiveSlotRows.flat().map((slotId) => renderPassiveSlot(slotId))}
                    </div>

                    {/* Right 19" Rack Ear */}
                    <div className="w-7 sm:w-9 flex-none border-l border-gray-400 bg-[#D7D7DA] flex flex-col justify-between items-center py-2.5">
                        <div className="w-3.5 h-2 rounded-full bg-white border border-gray-400" />
                        <div className="w-3.5 h-2 rounded-full bg-white border border-gray-400" />
                    </div>
                </div>
            </div>
        );
    }

    const layout = shelfLayouts[size];
    if (!layout) return null;

    const isVertical = layout.orientation === 'vertical';
    const approved4WccSlots = shelfDefinitions[size]?.cardAllowedSlots?.['4WCC-PCN-10G'];

    return (
        <div className={clsx('w-full mx-auto select-none', layout.maxWidthClass)}>
            <div
                className="relative w-full overflow-hidden rounded-md border border-gray-400 dark:border-gray-600 shadow-xl shadow-black/40 bg-gray-200"
                style={{ aspectRatio: `${layout.width} / ${layout.height}` }}
            >
                <img
                    src={layout.image}
                    alt={`ADVA ${size} Shelf`}
                    className="block w-full h-full object-fill pointer-events-none select-none"
                    draggable={false}
                />

                <div className="absolute inset-0">
                    {layout.slots.map((slot) => {
                        const cardData = slotsData[slot.id];
                        const cardName = cardData ? (cardData.cardType || '') : '';
                        const isOccupied = Boolean(cardName && cardName.startsWith && cardName.startsWith('(Occupied'));

                        // Covered by adjacent 2-slot card
                        if (isOccupied) return null;

                        const peerSlotId = shelfDefinitions[size]?.getPeerSlot?.(slot.id);
                        const peerCardData = peerSlotId ? slotsData[peerSlotId] : null;
                        const peerCardName = peerCardData ? (peerCardData.cardType || '') : '';
                        const isPeerOccupiedByMe = Boolean(
                            peerSlotId && peerCardName === `(Occupied by Slot ${slot.id})`
                        );
                        const nextSlot = isPeerOccupiedByMe
                            ? layout.slots.find((s) => s.id === peerSlotId)
                            : null;

                        const left = nextSlot ? Math.min(slot.left, nextSlot.left) : slot.left;
                        const top = nextSlot ? Math.min(slot.top, nextSlot.top) : slot.top;
                        const width = nextSlot
                            ? Math.max(slot.left + slot.width, nextSlot.left + nextSlot.width) - left
                            : slot.width;
                        const height = nextSlot
                            ? Math.max(slot.top + slot.height, nextSlot.top + nextSlot.height) - top
                            : slot.height;

                        const isConfigured = Boolean(cardName);
                        const isDecom = Boolean(cardData?.isDecom);
                        const isOpticsOnly = Boolean(cardData?.isOpticsOnly);
                        const is4WccApproved = Boolean(approved4WccSlots?.includes(slot.id));
                        const cardImage = isConfigured ? cardImages[cardName] : null;

                        const slotRangeLabel = nextSlot
                            ? `Slots ${[parseInt(slot.id, 10), parseInt(peerSlotId, 10)].sort((a, b) => a - b).join('-')}`
                            : `Slot ${slot.id}`;
                        const slotTitle = isConfigured
                            ? `${cardName}${isDecom ? ' [DECOM]' : ''}${isOpticsOnly ? ' [Optics Only]' : ''} — ${slotRangeLabel}`
                            : `Slot ${slot.id}${is4WccApproved ? ' (4WCC Cooling Approved)' : ''}`;

                        const handleKeyDown = (e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                onSlotClick(slot.id);
                            }
                        };

                        if (!isConfigured) {
                            return (
                                <div
                                    key={slot.id}
                                    role="button"
                                    tabIndex={0}
                                    aria-label={slotTitle}
                                    title={slotTitle}
                                    onClick={() => onSlotClick(slot.id)}
                                    onKeyDown={handleKeyDown}
                                    style={{
                                        left: `${left}%`,
                                        top: `${top}%`,
                                        width: `${width}%`,
                                        height: `${height}%`
                                    }}
                                    className="absolute bg-sky-400/25 hover:bg-sky-400/45 border border-sky-500/70 hover:border-sky-600 hover:z-10 cursor-pointer group flex items-center justify-center transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:z-10"
                                >
                                    <span
                                        className={clsx(
                                            'bg-slate-900/80 group-hover:bg-slate-950 text-white font-bold rounded shadow-sm border border-white/60 leading-none pointer-events-none whitespace-nowrap transition-colors duration-150',
                                            isVertical ? 'text-[10px] sm:text-[11px] px-1 py-0.5' : 'text-xs px-2.5 py-0.5'
                                        )}
                                    >
                                        {isVertical ? slot.id : `Slot ${slot.id}`}
                                    </span>
                                </div>
                            );
                        }

                        // Configured card slot — 100% opaque (zero transparency)
                        const needsRotation = Boolean(cardImage && cardImage.orientation !== layout.orientation);
                        const rotateDeg = cardImage?.orientation === 'vertical' ? -90 : 90;
                        const isNarrowVertical = isVertical && !nextSlot;

                        return (
                            <div
                                key={slot.id}
                                role="button"
                                tabIndex={0}
                                aria-label={slotTitle}
                                title={slotTitle}
                                onClick={() => onSlotClick(slot.id)}
                                onKeyDown={handleKeyDown}
                                style={{
                                    left: `${left}%`,
                                    top: `${top}%`,
                                    width: `${width}%`,
                                    height: `${height}%`,
                                    containerType: 'size'
                                }}
                                className={clsx(
                                    'absolute opacity-100 cursor-pointer overflow-hidden flex items-center justify-center text-center leading-tight hover:ring-2 hover:ring-amber-400 hover:z-10 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:z-10 transition-shadow duration-150',
                                    cardImage
                                        ? clsx(
                                            'bg-[#EBECEE] group',
                                            isDecom
                                                ? 'ring-2 ring-inset ring-[#DC2626]'
                                                : isOpticsOnly
                                                    ? 'ring-2 ring-inset ring-[#F59E0B]'
                                                    : ''
                                        )
                                        : clsx('p-0.5', getModuleColorClass(cardName, isDecom))
                                )}
                            >
                                {cardImage ? (
                                    <>
                                        <img
                                            src={cardImage.src}
                                            alt={cardName}
                                            style={
                                                needsRotation
                                                    ? {
                                                        width: '100cqh',
                                                        height: '100cqw',
                                                        transform: `rotate(${rotateDeg}deg)`
                                                    }
                                                    : undefined
                                            }
                                            className={clsx(
                                                'block object-fill pointer-events-none select-none',
                                                needsRotation ? 'max-w-none flex-none' : 'w-full h-full'
                                            )}
                                            draggable={false}
                                        />
                                        {(isDecom || isOpticsOnly) && (
                                            <div
                                                className={clsx(
                                                    'pointer-events-none absolute z-10 flex items-center justify-center gap-1',
                                                    isNarrowVertical
                                                        ? 'top-1.5 inset-x-0 flex-col'
                                                        : 'top-1 left-1 right-1 flex-wrap'
                                                )}
                                            >
                                                {isDecom && (
                                                    <span
                                                        className={clsx(
                                                            'bg-[#450A0A] text-[#FEF2F2] border border-[#FCA5A5] text-[9px] font-extrabold rounded-sm leading-none uppercase shadow',
                                                            isNarrowVertical ? 'px-0.5 py-1 [writing-mode:vertical-lr] rotate-180' : 'px-1 py-0.5'
                                                        )}
                                                    >
                                                        DECOM
                                                    </span>
                                                )}
                                                {isOpticsOnly && (
                                                    <span
                                                        className={clsx(
                                                            'bg-[#F59E0B] text-[#111827] border border-[#FDE68A] text-[9px] font-extrabold rounded-sm leading-none uppercase shadow',
                                                            isNarrowVertical ? 'px-0.5 py-1 [writing-mode:vertical-lr] rotate-180' : 'px-1 py-0.5'
                                                        )}
                                                    >
                                                        OPTICS
                                                    </span>
                                                )}
                                            </div>
                                        )}
                                        <span
                                            className={clsx(
                                                'pointer-events-none absolute z-20 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 bg-slate-950 text-white border border-white/75 text-[10px] font-bold px-1.5 py-0.5 rounded shadow-md whitespace-nowrap',
                                                isVertical && '[writing-mode:vertical-lr] rotate-180'
                                            )}
                                        >
                                            {cardName}
                                        </span>
                                    </>
                                ) : (
                                    <div
                                        className={clsx(
                                            'pointer-events-none flex items-center justify-center gap-1.5',
                                            isVertical ? 'flex-col' : 'flex-row min-w-0 px-2'
                                        )}
                                    >
                                        {isDecom && (
                                            <span
                                                className={clsx(
                                                    'bg-[#450A0A] text-[#FEF2F2] border border-[#FCA5A5] text-[9px] font-extrabold px-1 py-0.5 rounded-sm leading-none uppercase flex-none',
                                                    isVertical && '[writing-mode:vertical-lr] rotate-180'
                                                )}
                                            >
                                                DECOM
                                            </span>
                                        )}
                                        {isOpticsOnly && (
                                            <span
                                                className={clsx(
                                                    'bg-[#F59E0B] text-[#111827] border border-[#FDE68A] text-[9px] font-extrabold px-1 py-0.5 rounded-sm leading-none uppercase flex-none',
                                                    isVertical && '[writing-mode:vertical-lr] rotate-180'
                                                )}
                                            >
                                                OPTICS
                                            </span>
                                        )}
                                        <span
                                            className={clsx(
                                                'font-bold text-[11px] sm:text-xs tracking-tight',
                                                isVertical
                                                    ? '[writing-mode:vertical-lr] rotate-180 whitespace-nowrap'
                                                    : 'truncate'
                                            )}
                                        >
                                            {cardName}
                                        </span>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

