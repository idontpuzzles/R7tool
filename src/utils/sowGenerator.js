import { pathTemplates, twoSlotCards } from '../data/r7Data';

export function generateSOW(locations) {
    let fullSowHTML = '';
    let relevantPathTemplates = new Set();
    let locationOutputs = []; // Array of { locationIndex, clli, content } for per-location copying

    // Sort locations by index 1..10
    const sortedIndices = Object.keys(locations).map(Number).sort((a, b) => a - b);

    for (const i of sortedIndices) {
        const locationData = locations[i];
        if (!locationData) continue;

        let cardInstallLines = [];
        let opticsInstallLines = [];
        let fiberInstallLines = [];

        // Decom arrays present in legacy but unused in UI, keeping for compatibility
        let cardDecomLines = [];
        let opticsDecomLines = [];
        let fiberDecomLines = [];

        const locationCLLI = locationData.clli || `LOCATION ${i}`;
        let locationSowHTML = `===== ${locationCLLI} =====\n\n`;
        let hasContentForLocation = false;

        const shelvesToProcess = locationData.shelves
            ? Object.values(locationData.shelves).filter(s => s && s.slots && s.size)
            : [];

        shelvesToProcess.forEach(shelf => {
            const shelfNum = shelf.shelfNum;
            const shelfLetter = (shelf === locationData.shelfA) ? 'A' : 'B'; // Inference

            Object.entries(shelf.slots).forEach(([slotId, data]) => {
                if (data.occupiedBy) return; // Skip placeholders (legacy check)
                if (!data.cardType) return;
                if (data.cardType.startsWith('(Occupied by')) return; // Skip visual placeholders

                hasContentForLocation = true;

                // Path Templates
                if (data.cardType === '2TWCC-PCN-2G7U') {
                    const templates = pathTemplates[data.cardType];
                    if (data.cardMode === 'MUXW') {
                        // Use index 1 (GIG-E)
                        if (templates[1]) relevantPathTemplates.add(templates[1]);
                    } else {
                        // Use index 0 (2TRANS) - Default
                        if (templates[0]) relevantPathTemplates.add(templates[0]);
                    }
                } else if (pathTemplates[data.cardType]) {
                    pathTemplates[data.cardType].forEach(template => relevantPathTemplates.add(template));
                }

                let cardSlotBase = `Shelf ${shelfNum} Slot ${slotId}`;
                if (twoSlotCards.includes(data.cardType)) {
                    cardSlotBase = `Shelf ${shelfNum} Slots ${slotId},${parseInt(slotId) + 1}`;
                }

                const isDecom = data.isDecom;
                const verb = isDecom ? "Remove" : "Install";
                const fiberVerb = isDecom ? "Remove Fiber" : "Fiber";

                // Helper to push to correct array
                const pushCard = (line) => isDecom ? cardDecomLines.push(line) : cardInstallLines.push(line);
                const pushOptic = (line) => isDecom ? opticsDecomLines.push(line) : opticsInstallLines.push(line);
                const pushFiber = (line) => isDecom ? fiberDecomLines.push(line) : fiberInstallLines.push(line);

                // --- Card ---
                if (!data.isOpticsOnly) {
                    pushCard(`- ${data.cardType} - ${cardSlotBase}`);
                }

                // --- Optics & Cabling ---
                if (data.cardType === '10TCE-PCN-16GU+100G') {
                    const portData = data.optics?.[0] || {};
                    const isOpticComplete = portData.networkOptic && portData.networkOpticSlot && portData.channel && data.clientOptic;

                    if (isOpticComplete) {
                        const clientSummary = `- ${verb} ${data.numClientOptics}x ${data.clientOptic} in ${cardSlotBase} Client ports C1-C${data.numClientOptics}`;

                        pushOptic(`- ${verb} 1x ${portData.networkOptic} in ${cardSlotBase} Network Port ${portData.networkOpticSlot}${!isDecom ? ` - Tune to ${portData.channel}` : ''}`);
                        pushOptic(clientSummary);
                        pushFiber(`- ${fiberVerb} ${cardSlotBase}(${data.cardType}) Port ${portData.networkOpticSlot} to ${portData.filterShelf || '???'} - ${portData.channel}`);
                    }

                } else if (data.cardType === '16TCC-PCN-4GUS+10G') {
                    // 16TCC - Quantity Based
                    (data.optics || []).forEach((portData, idx) => {
                        // Network
                        if (portData.networkOptic && portData.networkOpticSlot) {
                            pushOptic(`- ${verb} 1x ${portData.networkOptic} in ${cardSlotBase} Network Port ${portData.networkOpticSlot}${!isDecom ? ` - Tune to ${portData.channel || '???'}` : ''}`);
                            if (portData.filterShelf && portData.channel) {
                                pushFiber(`- ${fiberVerb} ${cardSlotBase}(${data.cardType}) Port ${portData.networkOpticSlot} to ${portData.filterShelf} - ${portData.channel}`);
                            }
                        }

                        // Client (Qty)
                        const qty = parseInt(portData.clientOpticQty || 0);
                        if (qty > 0 && portData.clientOptic) {
                            const startNum = (idx === 0) ? 1 : 9;
                            const endNum = startNum + qty - 1;
                            const rangeStr = (qty === 1) ? `C${startNum}` : `C${startNum}-C${endNum}`;
                            pushOptic(`- ${verb} ${qty}x ${portData.clientOptic} in ${cardSlotBase} Client Ports ${rangeStr}`);
                        }
                    });

                } else if (data.cardType === 'MA-B5LT') {
                    const portData = data.optics?.[0] || {};
                    const isNetOpticComplete = portData.networkOptic && portData.networkOpticSlot && portData.channel;

                    if (isNetOpticComplete) {
                        pushOptic(`- ${verb} 1x ${portData.networkOptic} in ${cardSlotBase} Network Port ${portData.networkOpticSlot}${!isDecom ? ` - Tune to ${portData.channel}` : ''}`);
                        pushFiber(`- ${fiberVerb} ${cardSlotBase}(${data.cardType}) Port ${portData.networkOpticSlot} to ${portData.filterShelf || '???'} - ${portData.channel}`);
                    }

                    const slotRanges = ['C1-C4', 'C5-C8', 'C9-C12', 'C13-C16', 'C17-C20'];
                    (data.hdClientOptics || []).forEach((optic, j) => {
                        if (optic) {
                            pushOptic(`- ${verb} 1x ${optic} in ${cardSlotBase} Client Port ${slotRanges[j]}`);
                        }
                    });

                } else if (Array.isArray(data.optics)) {
                    // Standard Cards
                    data.optics.forEach(portData => {
                        if (portData.networkOptic && portData.networkOpticSlot) {
                            const tuneInfo = (data.cardType === '2TWCC-PCN-2G7U')
                                ? `- Set to ${data.cardMode || '2TRANS'}`
                                : `- Tune to ${portData.channel || '???'}`;

                            const suffix = !isDecom ? ` ${tuneInfo}` : ''; // No tuning instructions on removal

                            pushOptic(`- ${verb} 1x ${portData.networkOptic} in ${cardSlotBase} Network Port ${portData.networkOpticSlot}${suffix}`);

                            if (portData.filterShelf && portData.channel) {
                                pushFiber(`- ${fiberVerb} ${cardSlotBase}(${data.cardType}) Port ${portData.networkOpticSlot} to ${portData.filterShelf} - ${portData.channel}`);
                            }
                        }

                        if (portData.clientOptic && portData.clientOpticSlot) {
                            pushOptic(`- ${verb} 1x ${portData.clientOptic} in ${cardSlotBase} Client Port ${portData.clientOpticSlot}`);
                        }
                    });
                }
            });
        });

        // Assemble Location Block (content without CLLI header for copying)
        let outputBlock = '';

        // Decom Section First? Or Install First? Usually Decom first if replacing.
        if (cardDecomLines.length > 0) outputBlock += `CARD DECOMMISSION:\n${cardDecomLines.join('\n')}\n\n`;
        if (opticsDecomLines.length > 0) outputBlock += `OPTICS DECOMMISSION:\n${opticsDecomLines.join('\n')}\n\n`;
        if (fiberDecomLines.length > 0) outputBlock += `FIBER REMOVAL:\n${fiberDecomLines.join('\n')}\n\n`;

        if (cardInstallLines.length > 0) outputBlock += `CARD INSTALL:\n${cardInstallLines.join('\n')}\n\n`;
        if (opticsInstallLines.length > 0) outputBlock += `OPTICS INSTALL:\n${opticsInstallLines.join('\n')}\n\n`;
        if (fiberInstallLines.length > 0) outputBlock += `FIBER CABLING:\n${fiberInstallLines.join('\n')}\n\n`;

        if (hasContentForLocation) {
            // Store per-location content (without CLLI header) for copy functionality
            locationOutputs.push({
                locationIndex: i,
                clli: locationCLLI,
                content: outputBlock.trim()
            });

            locationSowHTML += outputBlock;
            if (fullSowHTML.length > 0) fullSowHTML += '\n\n------------------------------------\n\n';
            fullSowHTML += locationSowHTML;
        }
    }

    // Return object with per-location outputs
    const templatesStr = Array.from(relevantPathTemplates).join('\n');
    return { sow: fullSowHTML.trim(), templates: templatesStr, locationOutputs };
}

