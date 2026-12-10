import {
    pathTemplates,
    twoSlotCards,
    shelfDefinitions,
    is10TCECard,
    isBidiOptic,
    normalizeTceClientOptics,
    isPassiveShelf,
    PASSIVE_SHELF_BOM_KEY
} from '../data/r7Data';
import { SHELF_BUILD_SPECS } from '../data/shelfCatalog';
import { getLocationShelfContext, computeShelfHardware } from './shelfBomEngine';

export function generateSOW(locations, activeNumLocations = null) {
    let fullSowHTML = '';
    let relevantPathTemplates = new Set();
    let locationOutputs = []; // Array of { locationIndex, clli, content } for per-location copying

    if (!locations || typeof locations !== 'object') {
        return { sow: '', templates: '', locationOutputs: [] };
    }

    // Sort active locations by index 1..activeNumLocations
    const sortedIndices = Object.keys(locations)
        .map(Number)
        .filter(n => !Number.isNaN(n) && n >= 1 && (activeNumLocations == null || n <= activeNumLocations))
        .sort((a, b) => a - b);

    for (const i of sortedIndices) {
        const locationData = locations[i];
        if (!locationData) continue;

        let shelfInstallLines = [];
        let cardInstallLines = [];
        let opticsInstallLines = [];
        let fiberInstallLines = [];

        let cardDecomLines = [];
        let opticsDecomLines = [];
        let fiberDecomLines = [];

        const locationCLLI = locationData.clli || `LOCATION ${i}`;
        let locationSowHTML = `===== ${locationCLLI} =====\n\n`;
        let hasContentForLocation = false;

        const locCtx = getLocationShelfContext(locationData);
        const numShelves = locationData.numShelves || (locationData.shelves ? Object.keys(locationData.shelves).length : 0);
        const shelvesToProcess = [];
        for (let sIdx = 1; sIdx <= numShelves; sIdx++) {
            const sid = sIdx.toString();
            const shelf = locationData.shelves?.[sid];
            if (shelf && shelf.size) {
                shelvesToProcess.push({ sid, shelf });
            }
        }

        shelvesToProcess.forEach(({ sid, shelf }) => {
            const shelfNum = shelf.shelfNum;
            const buildSpec = SHELF_BUILD_SPECS[shelf.size];

            if (shelf.isNewShelf) {
                hasContentForLocation = true;
                if (isPassiveShelf(shelf.size)) {
                    shelfInstallLines.push(`- Install Passive Shelf (${PASSIVE_SHELF_BOM_KEY}) - Shelf ${shelfNum}`);
                } else if (buildSpec && buildSpec.family === 'F7') {
                    const res = computeShelfHardware(shelf, sid, locCtx);
                    const powerChoice = shelf.powerChoice || buildSpec.defaultPower;
                    const powerLabel = buildSpec.powerOptions.find(p => p.id === powerChoice)?.label || 'DC';
                    const role = shelf.role === 'expansion' ? 'expansion' : 'master';
                    const roleTxt = role === 'master' ? 'Master w/ NCU-3 & SCU-II' : 'Expansion w/ SCU-II & DM/2HU5';
                    shelfInstallLines.push(`- Install New ${buildSpec.model} Shelf (${powerLabel}; ${roleTxt}; ${res.emptySlots}x DM/5HU fillers) - Shelf ${shelfNum}`);
                    if (role === 'expansion' && shelf.includeExpansionLink !== false) {
                        shelfInstallLines.push(`- Install F7 Expansion Link (2x SFP/2G1/850I/MM/LC + 0.9m & 5m MM Jumpers) - Shelf ${shelfNum}`);
                    }
                } else if (buildSpec && buildSpec.family === 'F8') {
                    const res = computeShelfHardware(shelf, sid, locCtx);
                    const powerChoice = shelf.powerChoice || buildSpec.defaultPower;
                    const powerLabel = buildSpec.powerOptions.find(p => p.id === powerChoice)?.label || 'DC';
                    const ctrl = shelf.size === '12HU' && shelf.isAdditionalSh12 ? 'SCM-2 (TBD)' : 'ECM-2';
                    const masterShelfNum = locCtx.newF7MasterShelfId
                        ? (locationData.shelves?.[locCtx.newF7MasterShelfId]?.shelfNum || locCtx.newF7MasterShelfId)
                        : null;
                    const masterNote = masterShelfNum
                        ? `Linked to Shelf ${masterShelfNum} Master`
                        : (shelf.r7MasterStatus === 'none' ? 'R7 Master Required' : 'Linked to Existing R7 Master');
                    shelfInstallLines.push(`- Install New ${buildSpec.model} Sub-Shelf (${powerLabel}; ${ctrl}; ${masterNote}; ${res.emptySlots}x F8/SC-TM fillers) - Shelf ${shelfNum}`);
                    if (shelf.size === '12HU') {
                        const sh12Ordinal = locCtx.newSh12Ids ? locCtx.newSh12Ids.indexOf(sid) : 0;
                        const hdscmAlreadySlotted = sh12Ordinal >= 0 && sh12Ordinal < (locCtx.slottedHdscmCount || 0);
                        if (!hdscmAlreadySlotted) {
                            shelfInstallLines.push(`- Install HDSCM-PN in R7 Master Shelf (uplink for SH12 Shelf ${shelfNum})`);
                        }
                    }
                }
            }

            Object.entries(shelf.slots || {}).forEach(([slotId, data]) => {
                if (!data || data.occupiedBy) return; // Skip placeholders (legacy check)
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
                    const peerSlotId = shelfDefinitions?.[shelf.size]?.getPeerSlot?.(slotId);
                    const slotPair = peerSlotId
                        ? [parseInt(slotId, 10), parseInt(peerSlotId, 10)].sort((a, b) => a - b)
                        : [parseInt(slotId, 10), parseInt(slotId, 10) + 1];
                    cardSlotBase = `Shelf ${shelfNum} Slots ${slotPair.join(',')}`;
                }

                const isDecom = data.isDecom;
                const verb = isDecom ? "Remove" : "Install";
                const fiberVerb = isDecom ? "Remove Fiber" : "Fiber";

                const pushCard = (line) => isDecom ? cardDecomLines.push(line) : cardInstallLines.push(line);
                const pushOptic = (line) => isDecom ? opticsDecomLines.push(line) : opticsInstallLines.push(line);
                const pushFiber = (line) => isDecom ? fiberDecomLines.push(line) : fiberInstallLines.push(line);

                // --- Card ---
                if (!data.isOpticsOnly) {
                    pushCard(`- ${data.cardType} - ${cardSlotBase}`);
                }

                // --- Optics & Cabling ---
                if (is10TCECard(data.cardType)) {
                    const portData = data.optics?.[0] || {};
                    const netSlot = portData.networkOpticSlot || 'N';

                    if (portData.networkOptic && netSlot) {
                        pushOptic(`- ${verb} 1x ${portData.networkOptic} in ${cardSlotBase} Network Port ${netSlot}${!isDecom ? ` - Tune to ${portData.channel || '???'}` : ''}`);
                        if (portData.channel || portData.filterShelf) {
                            pushFiber(`- ${fiberVerb} ${cardSlotBase}(${data.cardType}) Port ${netSlot} to ${portData.filterShelf || '???'}${portData.channel ? ` - ${portData.channel}` : ''}`);
                        }
                    }

                    // Per-slot client optics C1-C10 with contiguous identical optic grouping
                    const clientSlots = normalizeTceClientOptics(data);
                    let run = null;
                    const flushRun = () => {
                        if (!run) return;
                        if (run.count === 1) {
                            pushOptic(`- ${verb} 1x ${run.optic} in ${cardSlotBase} Client Port C${run.startPort}`);
                        } else {
                            pushOptic(`- ${verb} ${run.count}x ${run.optic} in ${cardSlotBase} Client Ports C${run.startPort}-C${run.endPort}`);
                        }
                        run = null;
                    };

                    for (let idx = 0; idx < 10; idx++) {
                        const opt = clientSlots[idx];
                        const portNum = idx + 1;
                        if (!opt) {
                            flushRun();
                            continue;
                        }
                        if (run && run.optic === opt) {
                            run.endPort = portNum;
                            run.count += 1;
                        } else {
                            flushRun();
                            run = { optic: opt, startPort: portNum, endPort: portNum, count: 1 };
                        }
                    }
                    flushRun();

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
                        const qty = parseInt(portData.clientOpticQty || 0, 10);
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

                } else if (data.cardType === 'OSCM-PN' && Array.isArray(data.optics)) {
                    data.optics.forEach((portData, idx) => {
                        const portSlot = portData?.networkOpticSlot || (idx === 0 ? 'P1' : 'P2');
                        if (portData?.networkOptic) {
                            pushOptic(`- ${verb} 1x ${portData.networkOptic} in ${cardSlotBase} Port ${portSlot}`);
                            if (portData.filterShelf) {
                                pushFiber(`- ${fiberVerb} ${cardSlotBase}(${data.cardType}) Port ${portSlot} to ${portData.filterShelf}`);
                            }
                        }
                    });

                } else if (Array.isArray(data.optics)) {
                    // Standard Cards
                    data.optics.forEach(portData => {
                        if (portData.networkOptic && portData.networkOpticSlot) {
                            const bidi = isBidiOptic(portData.networkOptic);
                            let tuneInfo = '';
                            if (data.cardType === '2TWCC-PCN-2G7U') {
                                tuneInfo = `- Set to ${data.cardMode || '2TRANS'}`;
                            } else if (!bidi) {
                                tuneInfo = `- Tune to ${portData.channel || '???'}`;
                            }

                            const suffix = (!isDecom && tuneInfo) ? ` ${tuneInfo}` : '';

                            pushOptic(`- ${verb} 1x ${portData.networkOptic} in ${cardSlotBase} Network Port ${portData.networkOpticSlot}${suffix}`);

                            if (bidi) {
                                if (portData.filterShelf) {
                                    pushFiber(`- ${fiberVerb} ${cardSlotBase}(${data.cardType}) Port ${portData.networkOpticSlot} to ${portData.filterShelf}`);
                                }
                            } else if (portData.filterShelf && portData.channel) {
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

        if (locCtx.newF7Count > 0 && locationData.oscEnabled && (locCtx.slottedOscmCount || 0) === 0) {
            const paths = locationData.oscPaths === 2 ? 2 : 1;
            hasContentForLocation = true;
            shelfInstallLines.push(`- Install Out-of-Band OSC (1x OSCM-PN, ${paths}x SFP/FE/C1510V/SM/LC & OSFM+#1510) - Site NE`);
        }

        // Assemble Location Block (content without CLLI header for copying)
        let outputBlock = '';

        if (cardDecomLines.length > 0) outputBlock += `CARD DECOMMISSION:\n${cardDecomLines.join('\n')}\n\n`;
        if (opticsDecomLines.length > 0) outputBlock += `OPTICS DECOMMISSION:\n${opticsDecomLines.join('\n')}\n\n`;
        if (fiberDecomLines.length > 0) outputBlock += `FIBER REMOVAL:\n${fiberDecomLines.join('\n')}\n\n`;

        if (shelfInstallLines.length > 0) outputBlock += `SHELF INSTALL:\n${shelfInstallLines.join('\n')}\n\n`;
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


