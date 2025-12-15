import * as XLSX from 'xlsx';
import { bomDatabase } from '../data/r7Data';

export function exportBOM(locations) {
    let bomTally = {};
    const numLocations = 10;
    const locationHeaders = []; // index 0..9

    for (let i = 1; i <= numLocations; i++) {
        const locationData = locations[i];
        if (!locationData) {
            locationHeaders[i - 1] = `Location ${i}`;
            continue;
        }

        const locationName = locationData.clli || `Location ${i}`;
        locationHeaders[i - 1] = locationName;

        const shelves = [locationData.shelfA, locationData.shelfB].filter(s => s && s.slots && s.size);

        shelves.forEach(shelf => {
            Object.values(shelf.slots).forEach(data => {
                if (data.occupiedBy) return;
                if (!data.cardType) return;

                // Helper to add
                const add = (part, qty = 1) => {
                    if (!bomTally[part]) {
                        // Look up in database
                        const dbEntry = bomDatabase[part];
                        if (!dbEntry) return; // Unknown part
                        bomTally[part] = { part: dbEntry, locations: {} };
                    }
                    bomTally[part].locations[i] = (bomTally[part].locations[i] || 0) + qty;
                };

                if (!data.isOpticsOnly) add(data.cardType, 1);

                // Logic for optics (same "if special else standard")
                if (data.cardType === '10TCE-PCN-16GU+100G') {
                    // Network
                    const net = data.optics?.[0]?.networkOptic;
                    if (net) add(net, 1);
                    // Client
                    if (data.clientOptic && data.numClientOptics) {
                        add(data.clientOptic, parseInt(data.numClientOptics));
                    }
                } else if (data.cardType === 'MA-B5LT') {
                    const net = data.optics?.[0]?.networkOptic;
                    if (net) add(net, 1);
                    (data.hdClientOptics || []).forEach(opt => {
                        if (opt) add(opt, 1);
                    });
                } else {
                    // Standard
                    (data.optics || []).forEach(port => {
                        if (port.networkOptic) add(port.networkOptic, 1);
                        if (port.clientOptic) add(port.clientOptic, 1);
                    });
                }
            });
        });
    }

    // Build AOA
    let aoa = [];
    let headerRow = ["Category", "Component Name", "Description", "Part Number", "Lumen SAP#", "Item Price"];
    headerRow.push(...locationHeaders);
    headerRow.push("Total Quantity", "Total Price");
    aoa.push(headerRow);

    const sortedKeys = Object.keys(bomTally).sort((a, b) => {
        const catA = bomTally[a].part.category || "";
        const catB = bomTally[b].part.category || "";
        return catA.localeCompare(catB);
    });

    let grandTotal = 0;

    sortedKeys.forEach(partName => {
        const entry = bomTally[partName];
        let row = [
            entry.part.category,
            partName,
            entry.part.description,
            entry.part.partNumber,
            entry.part.sap,
            entry.part.price
        ];

        let totalQty = 0;
        for (let i = 1; i <= numLocations; i++) {
            const qty = entry.locations[i] || 0;
            row.push(qty);
            totalQty += qty;
        }

        const totalPrice = totalQty * entry.part.price;
        grandTotal += totalPrice;

        row.push(totalQty);
        row.push(totalPrice);
        aoa.push(row);
    });

    // Grand Total Row
    let footerRow = new Array(headerRow.length).fill("");
    footerRow[footerRow.length - 1] = grandTotal.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
    footerRow[0] = "Grand Total";
    aoa.push(footerRow);

    // Write Sheet
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet(aoa);
    XLSX.utils.book_append_sheet(wb, ws, "BOM");
    XLSX.writeFile(wb, "R7_BOM.xlsx");
}
