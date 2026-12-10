import { twoSlotCards } from '../data/r7Data';
import { SHELF_BUILD_SPECS, SHELF_HARDWARE_CATALOG } from '../data/shelfCatalog';

export function getLocationShelfContext(locationData) {
    const numShelves = locationData?.numShelves || (locationData?.shelves ? Object.keys(locationData.shelves).length : 0);
    let newF7MasterShelfId = null;
    let newF7Count = 0;
    let f7MasterCount = 0;
    let firstSh12Id = null;
    let slottedHdscmCount = 0;
    let slottedOscmCount = 0;
    const newSh12Ids = [];

    for (let i = 1; i <= numShelves; i++) {
        const sid = String(i);
        const shelf = locationData?.shelves?.[sid];
        if (!shelf || !shelf.size) continue;
        const spec = SHELF_BUILD_SPECS[shelf.size];
        if (!spec) continue;

        if (shelf.isNewShelf && spec.family === 'F7') {
            newF7Count += 1;
            const role = shelf.role === 'expansion' ? 'expansion' : 'master';
            if (role === 'master') {
                f7MasterCount += 1;
                if (!newF7MasterShelfId) {
                    newF7MasterShelfId = sid;
                }
            }
        }

        if (shelf.size === '12HU' && !firstSh12Id) {
            firstSh12Id = sid;
        }
        if (shelf.isNewShelf && shelf.size === '12HU') {
            newSh12Ids.push(sid);
        }

        Object.values(shelf.slots || {}).forEach((slotData) => {
            if (!slotData || slotData.occupiedBy || slotData.isDecom) return;
            if (slotData.cardType === 'HDSCM-PN') slottedHdscmCount += 1;
            if (slotData.cardType === 'OSCM-PN') slottedOscmCount += 1;
        });
    }

    return {
        newF7MasterShelfId,
        newF7Count,
        f7MasterCount,
        firstSh12Id,
        slottedHdscmCount,
        slottedOscmCount,
        newSh12Ids
    };
}

export function countShelfTrafficSlots(shelf) {
    let trafficSlotsUsed = 0;
    let has4Wcc = false;
    let has100gTwoSlot = false;

    Object.values(shelf?.slots || {}).forEach((slotData) => {
        if (!slotData || slotData.occupiedBy) return;
        const ct = slotData.cardType;
        if (!ct || ct.startsWith('(Occupied')) return;
        if (slotData.isDecom) return;

        const isTwo = twoSlotCards.includes(ct);
        trafficSlotsUsed += isTwo ? 2 : 1;

        if (ct === '4WCC-PCN-10G') has4Wcc = true;
        if (isTwo && ct !== '16TCC-PCN-4GUS+10G') has100gTwoSlot = true;
    });

    return { trafficSlotsUsed, has4Wcc, has100gTwoSlot };
}

export function resolveHardwarePart(itemKey, externalBomDb = null) {
    const base = SHELF_HARDWARE_CATALOG[itemKey];
    if (!base) return null;

    let resolvedPrice = base.price;
    if (
        externalBomDb &&
        base.priceStatus === 'CURRENT' &&
        base.partNumber &&
        base.partNumber !== 'TBD'
    ) {
        const extMatch = Object.values(externalBomDb).find(
            (entry) => entry && entry.partNumber === base.partNumber
        );
        if (extMatch && typeof extMatch.price === 'number' && extMatch.price > 0) {
            resolvedPrice = extMatch.price;
        }
    }

    return {
        ...base,
        price: base.priceStatus === 'TBD' ? null : (base.priceStatus === 'ZERO_UNPRICED' ? 0.00 : resolvedPrice)
    };
}

export function computeShelfHardware(shelf, shelfId, locCtx = null, externalBomDb = null) {
    const spec = shelf?.size ? SHELF_BUILD_SPECS[shelf.size] : null;
    if (!spec) {
        return {
            items: [],
            notices: [],
            usedSlots: 0,
            emptySlots: 0,
            hwTotal: 0,
            hasTbd: false,
            hasBlockingError: false
        };
    }

    const { trafficSlotsUsed, has4Wcc, has100gTwoSlot } = countShelfTrafficSlots(shelf);
    const emptySlots = Math.max(0, spec.capacity - trafficSlotsUsed);
    const items = [];
    const notices = [];

    const add = (itemKey, qty, note = '') => {
        if (!itemKey || qty <= 0) return;
        const resolved = resolveHardwarePart(itemKey, externalBomDb);
        if (!resolved) return;
        items.push({
            itemKey,
            item: itemKey,
            category: resolved.category,
            partNumber: resolved.partNumber,
            sap: resolved.sap,
            qty,
            price: resolved.price,
            priceStatus: resolved.priceStatus,
            description: resolved.description,
            installLocation: resolved.installLocation || '',
            note
        });
    };

    // Card-placement cooling notice applies in both Modify Existing and Add New modes
    if (shelf.size === '7HU' && has4Wcc) {
        notices.push({
            level: 'warn',
            text: '4WCC-PCN-10G on 7HU: max 40 C ambient and must sit in cooling-approved slots (3-4, 9-11, or 16-18).'
        });
    }

    if (shelf.isNewShelf) {
        const power = shelf.powerChoice || spec.defaultPower;
        const role = shelf.role === 'expansion' ? 'expansion' : 'master';

        if (shelf.size === '1HU-PASSIVE') {
            add('SH1HU/PASSIVE/FT', 1, '1RU Passive chassis (no SCU, NCU, or PSU)');
        } else if (shelf.size === '1HU') {
            add('SH1HU-R/PF', 1, '1RU F7 active chassis');
            add('FAN/1HU', 1, 'Field-replaceable fan');
            add('SCU-II', 1, '1 per F7 shelf');
            if (role === 'master') {
                add('NCU-3', 1, '1 per NE (master shelf)');
            } else {
                add('DM/2HU5', 1, 'Common filler (NCU-3 absent)');
            }
            add('DM/5HU', emptySlots, `${spec.capacity} - ${trafficSlotsUsed} traffic slots`);

            if (power === 'DC_200') {
                add('PSU/1HU-R-DC-200', 2, 'Redundant 200W DC PSU');
                add('CBL/DC/300/3AWG14/PHX/R-/B+', 2, '1 DC lead per PSU');
            } else {
                add('PSU/1HU-R-AC-200', 2, 'Redundant 200W AC PSU');
                add('CBL/AC/250/ST/US', 2, '1 AC cord per PSU');
                add('ADPT/PWR/ACPE/GRD', 2, 'Required AC grounding adapter');
            }

            if (has100gTwoSlot) {
                notices.push({
                    level: 'info',
                    text: '1HU Tip: If more than two 100G cards are expected here within 2-3 years, consider a 9HU shelf.'
                });
            }
        } else if (shelf.size === '7HU') {
            add('SH7HU', 1, '7RU F7 chassis');
            add('FAN/PLUG-IN', 1, 'Shelf fan module');
            add('SCU-II', 1, '1 per F7 shelf');
            if (role === 'master') {
                add('NCU-3', 1, '1 per NE (master shelf)');
            } else {
                add('DM/2HU5', 1, 'Common filler (NCU-3 absent)');
            }
            add('DM/5HU', emptySlots, `${spec.capacity} - ${trafficSlotsUsed} traffic slots`);

            if (power === 'DC_400') {
                add('PSU/7HU-DC', 2, 'Legacy 400W DC ($0 unpriced)');
                add('CBL/DC/300/3AWG14/FLT/R-/B+', 2, '1 lead per 400W PSU');
                notices.push({
                    level: 'warn',
                    text: '7HU 400W DC PSU shows $0.00 (legacy stock/unpriced row). Use 800W DC for new growth purchases.'
                });
            } else if (power === 'DC_800') {
                add('PSU/7HU-DC-800', 2, 'Preferred growth 800W DC PSU');
                add('CBL/DC/300/3AWG10/SUB-D/R-/B+', 2, '1 DC lead per 800W PSU');
            } else {
                add('PSU/7HU-AC-800', 2, 'High-power 800W AC PSU');
                add('CBL/AC/250/RA/US', 2, 'Confirm site AC connector');
                add('ADPT/PWR/ACPE/GRD', 2, 'Required AC grounding adapter');
            }
        } else if (shelf.size === '9HU') {
            add('SH9HU', 1, '9RU F7 chassis');
            add('CEM/9HU', 1, '9HU common equipment module');
            add('FAN/9HU', 3, '3 fan trays required (v12.5)');
            add('COVER EXTENSION/7HU/9HU', 1, 'Shelf cover extension');
            add('NEBS-KIT/9HU', 1, 'NEBS upgrade kit');
            add('SCU-II', 1, '1 per F7 shelf');
            if (role === 'master') {
                add('NCU-3', 1, '1 per NE (master shelf)');
            } else {
                add('DM/2HU5', 1, 'Common filler (NCU-3 absent)');
            }
            add('DM/5HU', emptySlots, `${spec.capacity} - ${trafficSlotsUsed} traffic slots`);

            if (power === 'DC_1000') {
                add('PSU/9HU-DC', 2, 'Two 1000W DC PSUs');
                add('CBL/DC/300/2AWG8/SUB-D/R-/B+', 2, '1 AWG8 lead per DC PSU');
            } else {
                add('PSU/9HU-AC', 3, 'v12.5 3-PSU AC formula');
                add('CBL/AC/250/RA-C19/US', 3, '1 C19 cable per AC PSU');
                notices.push({
                    level: 'warn',
                    text: '9HU AC Power: adds 3 AC PSUs and 3 C19 cords per v12.5 rules; verify site AC power and grounding before order release.'
                });
            }
        } else if (shelf.size === '3HU') {
            add('SH3', 1, '3RU F8 subtending shelf');
            add('CEM-7', 1, 'SH3 common equipment interface');
            add('ECM-2', 1, 'F8 element controller');
            add('FTM-7', 2, '2 independent fan trays');
            add('SC-XCM', 1, 'Controller-slot cover');
            add('F8/SC-TM', emptySlots, `${spec.capacity} - ${trafficSlotsUsed} traffic slots`);

            if (power === 'DC_900') {
                add('PSM-DC7', 2, 'Certified 900W-class DC PSM');
                add('CBL/DC/300/3AWG10/SUB-D/R-/B+', 2, '1 DC lead per PSM-DC7');
            } else {
                notices.push({
                    level: 'block',
                    text: '3HU AC power is not enabled in v12.5 without explicit architecture approval. Switch to DC power or obtain approval.'
                });
            }

            if (!locCtx?.newF7MasterShelfId && shelf.r7MasterStatus === 'none') {
                notices.push({
                    level: 'block',
                    text: 'SH3 cannot be deployed without an R7 Master shelf. Add a new F7 Master shelf (1HU/7HU/9HU) or confirm an existing one.'
                });
            }

            if (shelf.includeRtu) {
                add('F7/SW BASIC SH3', 1, 'Optional shelf RTU (SAP & price TBD)');
                notices.push({
                    level: 'warn',
                    text: 'Selected SH3 Software RTU has SAP and unit cost TBD; confirm procurement row before release.'
                });
            }
        } else if (shelf.size === '12HU') {
            add('SH12', 1, '12RU F8 gateway sub-shelf');
            add('CEM-2', 1, 'SH12 common equipment module');
            if (shelf.isAdditionalSh12) {
                add('SCM-2', 1, '2nd+ SH12 controller (SAP/cost TBD)');
                notices.push({
                    level: 'warn',
                    text: '2nd+ SH12 at site: uses SCM-2 instead of ECM-2, which currently has SAP and unit cost TBD.'
                });
            } else {
                add('ECM-2', 1, 'Element controller (1st SH12)');
                add('SC-XCM', 1, 'Controller-slot cover (SCM-2 absent)');
            }
            add('FTM-2', 3, '3 independent fan trays');
            add('F8/SC-TM', emptySlots, `${spec.capacity} - ${trafficSlotsUsed} traffic slots`);
            const sh12Ordinal = locCtx?.newSh12Ids ? locCtx.newSh12Ids.indexOf(shelfId) : 0;
            const hdscmAlreadySlotted = sh12Ordinal >= 0 && sh12Ordinal < (locCtx?.slottedHdscmCount || 0);
            if (hdscmAlreadySlotted) {
                notices.push({
                    level: 'info',
                    text: 'HDSCM-PN is already slotted in your R7 Master shelf at this location (skipped duplicate BOM line).'
                });
            } else {
                add('HDSCM-PN', 1, 'Installs in R7 Master (not inside SH12)');
            }

            if (power === 'DC_1200') {
                add('PSM-DC', 4, '4 DC power modules');
                add('CBLZ/DC/3M/2AWG8/SUB-D2/R-/B+', 8, '2 DC leads per PSM-DC');
            } else {
                notices.push({
                    level: 'block',
                    text: '12HU AC power is not enabled in v12.5 without explicit architecture approval. Switch to DC power or obtain approval.'
                });
            }

            if (!locCtx?.newF7MasterShelfId && shelf.r7MasterStatus === 'none') {
                notices.push({
                    level: 'block',
                    text: 'SH12 requires an R7 Master shelf to host HDSCM-PN. Add a new F7 Master or confirm an existing R7 Master.'
                });
            }

            notices.push({
                level: 'warn',
                text: '12HU adds HDSCM-PN to the R7 Master shelf; confirm management FE SFPs and fiber cabling before order release.'
            });

            if (shelf.includeRtu) {
                add('F7/SW BASIC SH12', 1, 'Optional shelf RTU (SAP & price TBD)');
                notices.push({
                    level: 'warn',
                    text: 'Selected SH12 Software RTU has SAP and unit cost TBD; confirm procurement row before release.'
                });
            }
        }

        // Warn on duplicate F7 Master (NCU-3) at same Location
        if (
            spec.family === 'F7' &&
            role === 'master' &&
            locCtx &&
            locCtx.f7MasterCount > 1 &&
            locCtx.newF7MasterShelfId !== shelfId
        ) {
            notices.push({
                level: 'warn',
                text: 'Only one Master Shelf (with NCU-3) should be deployed per site. Switch additional F7 shelves to Expansion.'
            });
        }

        // F7 Expansion optical link bundle
        if (spec.family === 'F7' && role === 'expansion' && shelf.includeExpansionLink !== false) {
            add('SFP/2G1/850I/MM/LC', 2, 'SCU-II up/down optical link');
            add('J/MM62/LC/DUP/0090/RED', 1, '0.9m MM duplex jumper');
            add('J/MM62/LC/DUP/0500/RED', 1, '5m MM duplex jumper');
        }
    }

    let hwTotal = 0;
    let hasTbd = false;
    items.forEach((it) => {
        if (it.price == null) hasTbd = true;
        else hwTotal += it.price * it.qty;
    });

    const hasBlockingError = notices.some((n) => n.level === 'block');

    return {
        items,
        notices,
        usedSlots: trafficSlotsUsed,
        emptySlots,
        hwTotal,
        hasTbd,
        hasBlockingError
    };
}

export function computeLocationOscItems(locationData, locCtx, externalBomDb = null) {
    if (!locCtx || locCtx.newF7Count <= 0 || !locationData?.oscEnabled || (locCtx.slottedOscmCount || 0) > 0) {
        return [];
    }

    const oscPaths = locationData.oscPaths === 2 ? 2 : 1;
    const specs = [
        ['OSCM-PN', 1, 'Out-of-band OSC (1 per NE)'],
        ['SFP/FE/C1510V/SM/LC', oscPaths, '1510nm OSC SFP per path'],
        ['OSFM+#1510', oscPaths, '1510nm OSC filter per path']
    ];

    return specs
        .map(([itemKey, qty, note]) => {
            const resolved = resolveHardwarePart(itemKey, externalBomDb);
            if (!resolved) return null;
            return {
                itemKey,
                item: itemKey,
                category: resolved.category,
                partNumber: resolved.partNumber,
                sap: resolved.sap,
                qty,
                price: resolved.price,
                priceStatus: resolved.priceStatus,
                description: resolved.description,
                installLocation: resolved.installLocation || '',
                note
            };
        })
        .filter(Boolean);
}

export function recommendShelfFromAnswers({ need, growth100g = 1, power = 'DC' }) {
    if (need === 'PASSIVE') {
        return { size: '1HU-PASSIVE', powerChoice: 'NONE' };
    }
    if (need === 'F8_CUSTOMER') {
        return { size: '3HU', powerChoice: power === 'AC' ? 'AC_DISABLED' : 'DC_900' };
    }
    if (need === 'F8_GATEWAY') {
        return { size: '12HU', powerChoice: power === 'AC' ? 'AC_DISABLED' : 'DC_1200' };
    }
    if (need === 'F7_100G' || need === 'F7_SMALL') {
        const size = growth100g > 2 ? '9HU' : '1HU';
        const powerChoice =
            size === '9HU'
                ? (power === 'AC' ? 'AC_1000' : 'DC_1000')
                : (power === 'AC' ? 'AC_200' : 'DC_200');
        return { size, powerChoice };
    }
    return { size: '7HU', powerChoice: power === 'AC' ? 'AC_800' : 'DC_800' };
}
