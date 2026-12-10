import ExcelJS from 'exceljs/dist/exceljs.min.js';
import {
    bomDatabase as fallbackDatabase,
    is10TCECard,
    normalizeOpticKey,
    normalizeTceClientOptics
} from '../data/r7Data';
import { BOM_CATEGORY_PRIORITY } from '../data/shelfCatalog';
import { lookupBomEntry } from './bomLoader';
import {
    getLocationShelfContext,
    computeShelfHardware,
    computeLocationOscItems
} from './shelfBomEngine';

export function tallyBOM(locations = {}, externalBomDatabase = null, activeNumLocations = null) {
    const bomDatabase = externalBomDatabase || fallbackDatabase;
    const bomTally = {};
    const blockingNotices = [];
    const reviewNotices = [];

    const numLocations = activeNumLocations ?? Math.min(
        10,
        Math.max(0, ...Object.keys(locations || {}).map(Number).filter(n => !Number.isNaN(n)))
    );

    const locationHeaders = [];
    for (let i = 1; i <= numLocations; i++) {
        const locationData = locations[i];
        if (!locationData) {
            locationHeaders[i - 1] = `Location ${i}`;
            continue;
        }

        const locationName = locationData.clli?.trim() || `Location ${i}`;
        locationHeaders[i - 1] = locationName;

        const addResolved = (key, partEntry, qty = 1) => {
            if (!key || !partEntry || !qty) return;
            if (!bomTally[key]) {
                bomTally[key] = {
                    part: {
                        category: partEntry.category,
                        description: partEntry.description || '',
                        partNumber: partEntry.partNumber != null ? String(partEntry.partNumber) : 'TBD',
                        sap: partEntry.sap != null ? String(partEntry.sap) : 'TBD',
                        price: partEntry.price,
                        priceStatus: partEntry.priceStatus || (partEntry.price == null ? 'TBD' : (partEntry.price === 0 ? 'ZERO_UNPRICED' : 'CURRENT')),
                        installLocation: partEntry.installLocation || '',
                        note: partEntry.note || ''
                    },
                    locations: {}
                };
            }
            bomTally[key].locations[i] = (bomTally[key].locations[i] || 0) + qty;
        };

        const add = (part, qty = 1) => {
            if (!part || !qty) return;
            const canonicalKey = normalizeOpticKey(part);
            if (!bomTally[canonicalKey]) {
                const dbEntry = lookupBomEntry(bomDatabase, canonicalKey);
                if (!dbEntry) return; // Unknown part
                bomTally[canonicalKey] = {
                    part: {
                        ...dbEntry,
                        partNumber: dbEntry.partNumber != null ? String(dbEntry.partNumber) : 'TBD',
                        sap: dbEntry.sap != null ? String(dbEntry.sap) : 'TBD'
                    },
                    locations: {}
                };
            }
            bomTally[canonicalKey].locations[i] = (bomTally[canonicalKey].locations[i] || 0) + qty;
        };

        const locCtx = getLocationShelfContext(locationData);
        const numShelves = locationData.numShelves || (locationData.shelves ? Object.keys(locationData.shelves).length : 0);

        for (let sIdx = 1; sIdx <= numShelves; sIdx++) {
            const sid = sIdx.toString();
            const shelf = locationData.shelves?.[sid];
            if (!shelf || !shelf.size) continue;

            const shelfLabel = shelf.shelfNum?.trim() || sid;
            const hwResult = computeShelfHardware(shelf, sid, locCtx, bomDatabase);

            hwResult.notices.forEach(notice => {
                const msg = `Shelf ${shelfLabel} (${locationName}): ${notice.text}`;
                if (notice.level === 'block') {
                    blockingNotices.push(msg);
                } else if (notice.level === 'warn') {
                    reviewNotices.push(msg);
                }
            });

            if (shelf.isNewShelf) {
                hwResult.items.forEach(item => {
                    addResolved(item.itemKey, item, item.qty);
                });
            }

            if (!shelf.slots) continue;

            Object.values(shelf.slots).forEach(data => {
                if (!data || data.occupiedBy) return;
                if (!data.cardType || data.cardType.startsWith('(Occupied')) return;
                if (data.isDecom) return;

                if (!data.isOpticsOnly) add(data.cardType, 1);

                // Logic for optics
                if (is10TCECard(data.cardType)) {
                    const net = data.optics?.[0]?.networkOptic;
                    if (net) add(net, 1);
                    normalizeTceClientOptics(data).forEach(opt => {
                        if (opt) add(opt, 1);
                    });
                } else if (data.cardType === '16TCC-PCN-4GUS+10G') {
                    (data.optics || []).forEach(port => {
                        if (port.networkOptic) add(port.networkOptic, 1);
                        if (port.clientOptic && port.clientOpticQty) {
                            add(port.clientOptic, parseInt(port.clientOpticQty, 10));
                        }
                    });
                } else if (data.cardType === 'MA-B5LT') {
                    const net = data.optics?.[0]?.networkOptic;
                    if (net) add(net, 1);
                    (data.hdClientOptics || []).forEach(opt => {
                        if (opt) add(opt, 1);
                    });
                } else {
                    (data.optics || []).forEach(port => {
                        if (port.networkOptic) add(port.networkOptic, 1);
                        if (port.clientOptic) add(port.clientOptic, 1);
                    });
                }
            });
        }

        // Location-level NE Out-of-Band OSC hardware (once per NE)
        const oscItems = computeLocationOscItems(locationData, locCtx, bomDatabase);
        oscItems.forEach(item => {
            addResolved(item.itemKey, item, item.qty);
        });
    }

    const locationsWithParts = [];
    for (let i = 1; i <= numLocations; i++) {
        const hasParts = Object.values(bomTally).some(entry => entry.locations[i] > 0);
        if (hasParts) {
            locationsWithParts.push(i);
        }
    }

    const sortedKeys = Object.keys(bomTally).sort((a, b) => {
        const catA = bomTally[a].part.category || '';
        const catB = bomTally[b].part.category || '';
        const prioA = BOM_CATEGORY_PRIORITY[catA] ?? 99;
        const prioB = BOM_CATEGORY_PRIORITY[catB] ?? 99;
        if (prioA !== prioB) return prioA - prioB;
        const catCmp = catA.localeCompare(catB);
        return catCmp !== 0 ? catCmp : a.localeCompare(b);
    });

    let subtotal = 0;
    let hasTbd = false;
    sortedKeys.forEach(key => {
        const entry = bomTally[key];
        const totalQty = locationsWithParts.reduce((sum, locIdx) => sum + (entry.locations[locIdx] || 0), 0);
        if (entry.part.price == null) {
            hasTbd = true;
        } else {
            subtotal += totalQty * entry.part.price;
        }
    });

    return {
        bomTally,
        sortedKeys,
        locationHeaders,
        locationsWithParts,
        numLocations,
        subtotal,
        hasTbd,
        blockingNotices,
        reviewNotices
    };
}

export async function exportBOM(locations, netbuildId = '', externalBomDatabase = null, activeNumLocations = null, options = {}) {
    const { includeTax = true } = options;
    // Use external BOM if provided, otherwise fallback
    const bomDatabase = externalBomDatabase || fallbackDatabase;

    try {
        // Debug/Safety check for library load
        if (!ExcelJS) {
            if (typeof alert === 'function') alert('Critical Error: ExcelJS library failed to load.');
            return;
        }

        const {
            bomTally,
            sortedKeys,
            locationHeaders,
            locationsWithParts,
            numLocations,
            hasTbd
        } = tallyBOM(locations, bomDatabase, activeNumLocations);

        if (sortedKeys.length === 0) {
            if (typeof alert === 'function') {
                alert('No installable shelves, cards, or optics found to export. (Decommissioned items are excluded from the BOM.)');
            }
            return;
        }

        // --- ExcelJS Logic ---
        // Handle potential import quirk where default export is wrapped
        const WorkbookClass = ExcelJS.Workbook || (ExcelJS.default && ExcelJS.default.Workbook);

        if (!WorkbookClass) {
            throw new Error(`ExcelJS library loaded but Workbook constructor missing. Keys: ${Object.keys(ExcelJS).join(', ')}`);
        }

        const workbook = new WorkbookClass();
        const worksheet = workbook.addWorksheet('BOM');

        // Define Columns
        const columns = [
            { header: 'Category', key: 'cat', width: 13 },
            { header: 'Component Name', key: 'name', width: 37 },
            { header: 'Description', key: 'desc', width: 48 },
            { header: 'Part Number', key: 'part', width: 16, style: { numFmt: '@' } },
            { header: 'Lumen SAP#', key: 'sap', width: 14, style: { numFmt: '@' } },
            { header: 'Item Price', key: 'price', width: 14, style: { numFmt: '$#,##0.00' } },
        ];

        locationsWithParts.forEach(i => {
            columns.push({ header: locationHeaders[i - 1], key: `loc_${i}`, width: 14, style: { alignment: { horizontal: 'center' } } });
        });

        columns.push({ header: 'Total Quantity', key: 'totQty', width: 15, style: { font: { bold: true }, alignment: { horizontal: 'center' } } });
        columns.push({ header: 'Total Price', key: 'totPrice', width: 28, style: { font: { bold: true }, numFmt: '$#,##0.00' } });

        worksheet.columns = columns;

        // Build Header Row Styling
        const headerRow = worksheet.getRow(1);
        headerRow.eachCell((cell) => {
            cell.fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'FF4472C4' } // Blue
            };
            cell.font = {
                color: { argb: 'FFFFFFFF' }, // White
                bold: true
            };
        });

        let grandTotal = 0;

        sortedKeys.forEach((partName, index) => {
            const entry = bomTally[partName];

            let totalQty = 0;
            const isTbdPrice = entry.part.price == null;
            const rowDesc = entry.part.installLocation
                ? `${entry.part.description} [Install in ${entry.part.installLocation}]`
                : entry.part.description;

            const rowData = {
                cat: entry.part.category,
                name: partName,
                desc: rowDesc,
                part: String(entry.part.partNumber ?? 'TBD'),
                sap: String(entry.part.sap ?? 'TBD'),
                price: isTbdPrice ? 'TBD' : entry.part.price
            };

            locationsWithParts.forEach(i => {
                const qty = entry.locations[i] || 0;
                rowData[`loc_${i}`] = qty || ''; // Blank if 0
                totalQty += qty;
            });

            rowData.totQty = totalQty;
            if (isTbdPrice) {
                rowData.totPrice = 'TBD';
            } else {
                const totalPrice = totalQty * entry.part.price;
                rowData.totPrice = totalPrice;
                grandTotal += totalPrice;
            }

            const row = worksheet.addRow(rowData);

            // Force text formatting for leading-zero part/SAP strings and TBD price cells
            row.getCell('part').numFmt = '@';
            row.getCell('sap').numFmt = '@';
            if (isTbdPrice) {
                row.getCell('price').numFmt = '@';
                row.getCell('totPrice').numFmt = '@';
            }

            // Zebra Striping: Light Blue (#D9E1F2) on Even indices (0, 2...)
            if (index % 2 === 0) {
                row.eachCell({ includeEmpty: true }, (cell) => {
                    cell.fill = {
                        type: 'pattern',
                        pattern: 'solid',
                        fgColor: { argb: 'FFD9E1F2' }
                    };
                });
            }
        });

        // Totals Calculations
        const taxRate = 0.095;
        const taxAmount = includeTax ? grandTotal * taxRate : 0;
        const finalTotal = grandTotal + taxAmount;
        const tbdSuffix = hasTbd ? ' (Excludes TBD items)' : '';

        // Add Spacer Row
        worksheet.addRow([]);

        // Helpers for total rows
        const lastColIndex = columns.length;
        const priceColIndex = lastColIndex;
        const labelColIndex = lastColIndex - 2; // Roughly under columns before Total Qty

        // Subtotal
        const subRow = worksheet.addRow([]);
        subRow.getCell(priceColIndex).value = grandTotal;
        subRow.getCell(priceColIndex).font = { bold: true };
        subRow.getCell(labelColIndex).value = `${includeTax ? 'Subtotal' : 'Total'}${tbdSuffix}`;
        subRow.getCell(labelColIndex).font = { bold: true };
        subRow.getCell(labelColIndex).alignment = { horizontal: 'right' };

        worksheet.mergeCells(subRow.number, 1, subRow.number, labelColIndex);

        // Optional Tax
        if (includeTax) {
            const taxRow = worksheet.addRow([]);
            taxRow.getCell(priceColIndex).value = taxAmount;
            taxRow.getCell(priceColIndex).font = { bold: true };
            taxRow.getCell(labelColIndex).value = 'Tax and Shipping (9.5%)';
            taxRow.getCell(labelColIndex).font = { bold: true };
            taxRow.getCell(labelColIndex).alignment = { horizontal: 'right' };

            worksheet.mergeCells(taxRow.number, 1, taxRow.number, labelColIndex);
        }

        // Final Total - Highlighted
        const finalRow = worksheet.addRow([]);
        const finalPriceCell = finalRow.getCell(priceColIndex);
        const finalLabelCell = finalRow.getCell(labelColIndex);
        const finalQtyCell = finalRow.getCell(priceColIndex - 1);
        const finalLabelText = `FINAL TOTAL${tbdSuffix}`;

        finalPriceCell.value = finalTotal;
        finalLabelCell.value = finalLabelText;

        // Apply Yellow Highlight and Borders
        const highlightStyle = {
            fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFF00' } }, // Yellow
            font: { bold: true, size: 12 },
            border: { top: { style: 'medium' }, bottom: { style: 'medium' } }
        };

        finalLabelCell.style = {
            ...highlightStyle,
            alignment: { horizontal: 'right' },
            border: { ...highlightStyle.border, left: { style: 'medium' } }
        };

        worksheet.mergeCells(finalRow.number, 1, finalRow.number, labelColIndex);
        const mergedLabel = finalRow.getCell(1);
        mergedLabel.value = finalLabelText;
        mergedLabel.style = {
            ...highlightStyle,
            alignment: { horizontal: 'right' },
            border: { ...highlightStyle.border, left: { style: 'medium' } }
        };

        finalQtyCell.style = {
            ...highlightStyle,
            border: { ...highlightStyle.border }
        };

        finalPriceCell.style = {
            ...highlightStyle,
            numFmt: '$#,##0.00',
            border: { ...highlightStyle.border, right: { style: 'medium' } }
        };

        // Filename
        const clliList = [];
        for (let i = 1; i <= numLocations; i++) {
            const locationData = locations[i];
            if (locationData && locationData.clli && locationData.clli.trim()) {
                clliList.push(locationData.clli.trim());
            }
        }

        const parts = ['BOM'];
        if (netbuildId && netbuildId.trim()) {
            parts.push(netbuildId.trim());
        }
        if (clliList.length > 0) {
            parts.push(...clliList);
        }
        parts.push('R7');
        const filename = parts.join('-') + '.xlsx';

        // Generate Buffer and Download
        const buffer = await workbook.xlsx.writeBuffer();
        const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

    } catch (e) {
        alert('BOM Export Failed: ' + e.message);
        console.error('BOM Export Error:', e);
    }
}
