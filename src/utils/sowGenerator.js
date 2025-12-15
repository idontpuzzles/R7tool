import { pathTemplates } from '../data/r7Data';

export function generateSOW(locations) {
    let fullSowHTML = '';
    let relevantPathTemplates = new Set();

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

        const shelvesToProcess = [locationData.shelfA, locationData.shelfB].filter(s => s && s.slots && s.size);

        shelvesToProcess.forEach(shelf => {
            const shelfNum = shelf.shelfNum;
            const shelfLetter = (shelf === locationData.shelfA) ? 'A' : 'B'; // Inference

            Object.entries(shelf.slots).forEach(([slotId, data]) => {
                if (data.occupiedBy) return; // Skip placeholders
                if (!data.cardType) return;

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

                const cardSlotBase = `Shelf ${shelfNum} Slot ${slotId}`;

                // --- Card Install ---
                if (!data.isOpticsOnly) {
                    cardInstallLines.push(`- ${data.cardType} - ${cardSlotBase}`);
                }

                // --- Optics & Cabling ---
                // Handle different card types logic

                if (data.cardType === '10TCE-PCN-16GU+100G') {
                    const portData = data.optics?.[0] || {};
                    const isOpticComplete = portData.networkOptic && portData.networkOpticSlot && portData.channel && data.clientOptic;

                    if (isOpticComplete) {
                        const clientSummary = `- Install ${data.numClientOptics}x ${data.clientOptic} in ${cardSlotBase} Client ports C1-C${data.numClientOptics}`;

                        opticsInstallLines.push(`- Install 1x ${portData.networkOptic} in ${cardSlotBase} Network Port ${portData.networkOpticSlot} - Tune to ${portData.channel}`);
                        opticsInstallLines.push(clientSummary);
                        fiberInstallLines.push(`- Fiber ${cardSlotBase}(${data.cardType}) Port ${portData.networkOpticSlot} to ${portData.filterShelf || '???'} - ${portData.channel}`);
                    }

                } else if (data.cardType === 'MA-B5LT') {
                    const portData = data.optics?.[0] || {};
                    const isNetOpticComplete = portData.networkOptic && portData.networkOpticSlot && portData.channel;

                    if (isNetOpticComplete) {
                        opticsInstallLines.push(`- Install 1x ${portData.networkOptic} in ${cardSlotBase} Network Port ${portData.networkOpticSlot} - Tune to ${portData.channel}`);
                        fiberInstallLines.push(`- Fiber ${cardSlotBase}(${data.cardType}) Port ${portData.networkOpticSlot} to ${portData.filterShelf || '???'} - ${portData.channel}`);
                    }

                    const slotRanges = ['C1-C4', 'C5-C8', 'C9-C12', 'C13-C16', 'C17-C20'];
                    (data.hdClientOptics || []).forEach((optic, j) => {
                        if (optic) {
                            opticsInstallLines.push(`- Install 1x ${optic} in ${cardSlotBase} Client Port ${slotRanges[j]}`);
                        }
                    });

                } else if (Array.isArray(data.optics)) {
                    // Standard Cards
                    data.optics.forEach(portData => {
                        const isNetComplete = portData.networkOptic && portData.networkOpticSlot; // && channel/transmit?
                        // Legacy check: isOpticComplete = net && netSlot && channel && client && clientSlot.
                        // But some ports only have Net or Client.

                        // We'll relax check or match legacy strictness? Matches legacy `if (isOpticComplete)`.
                        // But `isOpticComplete` depended on `portData.clientOptic` which might be null for 2TWCC?
                        // 2TWCC has Net (NE) and Net (NW). No Client. 
                        // Legacy logic for standard cards: `const isOpticComplete = portData.networkOptic ... && portData.clientOptic ...`
                        // IF a port has net AND client defined in `cardPortDefinitions`.
                        // If it only has `net`, then `portData.clientOptic` check would fail?
                        // Legacy code:
                        // `const isOpticComplete = portData.networkOptic && portData.networkOpticSlot && portData.channel && portData.clientOptic && portData.clientOpticSlot;`
                        // Wait, for `2TWCC-PCN-2G7U` (Ports NE, NW), they have `net` but `client: null`.
                        // So `portData.clientOptic` would be undefined?
                        // Does legacy fail to sow for 2TWCC?
                        // `cardPortDefinitions`: `2TWCC` -> `client: null`.

                        // Ah, let's re-read legacy `updateSOW` (Step 270 line 2266).
                        // It CHECKS `portData.clientOptic`.
                        // This implies standard cards in legacy MUST have client optics to be SOW'd?
                        // Or maybe `2TWCC` was handled differently?
                        // Line 2282: `if (data.cardType === '2TWCC-PCN-2G7U')`.
                        // But it's inside `if (isOpticComplete)`.

                        // If `2TWCC` ports have no client, `portData.clientOptic` is undefined. `isOpticComplete` false.
                        // So 2TWCC SOW generation seems BROKEN in legacy or I misunderstand.
                        // Or `2TWCC` Logic is special?

                        // I will assume for now I should generate partial SOW if fields present.

                        let lineGenerated = false;

                        if (portData.networkOptic && portData.networkOpticSlot) {
                            const tuneInfo = (data.cardType === '2TWCC-PCN-2G7U')
                                ? `- Set to ${portData.transmitType || '???'}`
                                : `- Tune to ${portData.channel || '???'}`;

                            opticsInstallLines.push(`- Install 1x ${portData.networkOptic} in ${cardSlotBase} Network Port ${portData.networkOpticSlot} ${tuneInfo}`);

                            if (portData.filterShelf && portData.channel) {
                                fiberInstallLines.push(`- Fiber ${cardSlotBase}(${data.cardType}) Port ${portData.networkOpticSlot} to ${portData.filterShelf} - ${portData.channel}`);
                            }
                            lineGenerated = true;
                        }

                        if (portData.clientOptic && portData.clientOpticSlot) {
                            opticsInstallLines.push(`- Install 1x ${portData.clientOptic} in ${cardSlotBase} Client Port ${portData.clientOpticSlot}`);
                            lineGenerated = true;
                        }
                    });
                }
            });
        });

        // Assemble Location Block
        let installBlock = '';
        if (cardInstallLines.length > 0) installBlock += `CARD INSTALL:\n${cardInstallLines.join('\n')}\n\n`;
        if (opticsInstallLines.length > 0) installBlock += `OPTICS INSTALL:\n${opticsInstallLines.join('\n')}\n\n`;
        if (fiberInstallLines.length > 0) installBlock += `FIBER CABLING:\n${fiberInstallLines.join('\n')}\n\n`;

        if (hasContentForLocation) {
            locationSowHTML += installBlock;
            if (fullSowHTML.length > 0) fullSowHTML += '\n\n------------------------------------\n\n';
            fullSowHTML += locationSowHTML;
        }
    }

    // Return object
    const templatesStr = Array.from(relevantPathTemplates).join('\n');
    return { sow: fullSowHTML.trim(), templates: templatesStr };
}
