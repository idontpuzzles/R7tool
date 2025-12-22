import ExcelJS from 'exceljs/dist/exceljs.min.js';
import { bomDatabase as fallbackDatabase } from '../data/r7Data';

export async function exportBOM(locations, netbuildId = '', externalBomDatabase = null) {
    // Use external BOM if provided, otherwise fallback
    const bomDatabase = externalBomDatabase || fallbackDatabase;

    try {
        // Debug/Safety check for library load
        if (!ExcelJS) {
            alert('Critical Error: ExcelJS library failed to load.');
            return;
        }

        // Logic to tally parts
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

            const shelves = locationData.shelves
                ? Object.values(locationData.shelves).filter(s => s && s.slots && s.size)
                : [];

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

                    // Logic for optics
                    if (data.cardType === '10TCE-PCN-16GU+100G') {
                        const net = data.optics?.[0]?.networkOptic;
                        if (net) add(net, 1);
                        if (data.clientOptic && data.numClientOptics) {
                            add(data.clientOptic, parseInt(data.numClientOptics));
                        }
                    } else if (data.cardType === '16TCC-PCN-4GUS+10G') {
                        (data.optics || []).forEach(port => {
                            if (port.networkOptic) add(port.networkOptic, 1);
                            if (port.clientOptic && port.clientOpticQty) {
                                add(port.clientOptic, parseInt(port.clientOpticQty));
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
            });
        }

        // Determine which locations actually have parts
        const locationsWithParts = [];
        for (let i = 1; i <= numLocations; i++) {
            const hasParts = Object.values(bomTally).some(entry => entry.locations[i] > 0);
            if (hasParts) {
                locationsWithParts.push(i);
            }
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
        // Width map: 7px approx per char.
        // A=71 (10), B=260 (37), C=340 (48), D=110 (15), E=100 (14), F=100 (14)
        // Locs=100 (14), TotQty=110 (15), TotPrice=200 (28)
        const columns = [
            { header: 'Category', key: 'cat', width: 10 },
            { header: 'Component Name', key: 'name', width: 37 },
            { header: 'Description', key: 'desc', width: 48 },
            { header: 'Part Number', key: 'part', width: 15 },
            { header: 'Lumen SAP#', key: 'sap', width: 14 },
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

        // Populate Data
        const sortedKeys = Object.keys(bomTally).sort((a, b) => {
            const catA = bomTally[a].part.category || "";
            const catB = bomTally[b].part.category || "";
            return catA.localeCompare(catB);
        });

        let grandTotal = 0;

        sortedKeys.forEach((partName, index) => {
            const entry = bomTally[partName];

            let totalQty = 0;
            const rowData = {
                cat: entry.part.category,
                name: partName,
                desc: entry.part.description,
                part: entry.part.partNumber,
                sap: entry.part.sap,
                price: entry.part.price
            };

            locationsWithParts.forEach(i => {
                const qty = entry.locations[i] || 0;
                rowData[`loc_${i}`] = qty || ''; // Blank if 0
                totalQty += qty;
            });

            rowData.totQty = totalQty;
            const totalPrice = totalQty * entry.part.price;
            rowData.totPrice = totalPrice;
            grandTotal += totalPrice;

            const row = worksheet.addRow(rowData);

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
        const taxAmount = grandTotal * taxRate;
        const finalTotal = grandTotal + taxAmount;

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
        subRow.getCell(labelColIndex).value = 'Total';
        subRow.getCell(labelColIndex).font = { bold: true };
        subRow.getCell(labelColIndex).alignment = { horizontal: 'right' };

        // Use worksheet.mergeCells for reliability
        worksheet.mergeCells(subRow.number, 1, subRow.number, labelColIndex);

        // Tax
        const taxRow = worksheet.addRow([]);
        taxRow.getCell(priceColIndex).value = taxAmount;
        taxRow.getCell(priceColIndex).font = { bold: true };
        taxRow.getCell(labelColIndex).value = 'Tax and Shipping (9.5%)';
        taxRow.getCell(labelColIndex).font = { bold: true };
        taxRow.getCell(labelColIndex).alignment = { horizontal: 'right' };

        worksheet.mergeCells(taxRow.number, 1, taxRow.number, labelColIndex);

        // Final Total - Highlighted
        const finalRow = worksheet.addRow([]);
        const finalPriceCell = finalRow.getCell(priceColIndex);
        const finalLabelCell = finalRow.getCell(labelColIndex);
        const finalQtyCell = finalRow.getCell(priceColIndex - 1); // The empty cell in between

        finalPriceCell.value = finalTotal;
        finalLabelCell.value = 'FINAL TOTAL';

        // Apply Yellow Highlight and Borders
        const highlightStyle = {
            fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFF00' } }, // Yellow
            font: { bold: true, size: 12 },
            border: { top: { style: 'medium' }, bottom: { style: 'medium' } }
        };

        // Label Cell Styling
        finalLabelCell.style = {
            ...highlightStyle,
            alignment: { horizontal: 'right' },
            border: { ...highlightStyle.border, left: { style: 'medium' } }
        };

        // Left merge
        worksheet.mergeCells(finalRow.number, 1, finalRow.number, labelColIndex);
        // Re-apply style to the merged cell's master
        const mergedLabel = finalRow.getCell(1);
        mergedLabel.value = 'FINAL TOTAL';
        mergedLabel.style = {
            ...highlightStyle,
            alignment: { horizontal: 'right' },
            border: { ...highlightStyle.border, left: { style: 'medium' } }
        };

        // Middle Cell (Qty col) styling (Yellow background)
        finalQtyCell.style = {
            ...highlightStyle,
            border: { ...highlightStyle.border }
        };

        // Price Cell Styling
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
