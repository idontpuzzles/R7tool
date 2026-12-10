import * as XLSX from 'xlsx';
import {
    bomDatabase as fallbackDatabase,
    normalizeOpticAbbrev,
    normalizeOpticKey
} from '../data/r7Data';

// Cache for loaded BOM data
let cachedBomDatabase = null;
let loadingPromise = null;

/**
 * Fetch and parse BOM.xlsm from the same folder as the app
 * @returns {Promise<Object>} - The BOM database object
 */
export async function loadExternalBom() {
    // Return cached if available
    if (cachedBomDatabase) {
        return cachedBomDatabase;
    }

    // If already loading, wait for that
    if (loadingPromise) {
        return loadingPromise;
    }

    loadingPromise = (async () => {
        try {
            // Fetch BOM.xlsm from same folder as app
            const response = await fetch('./BOM.xlsm');
            if (!response.ok) {
                throw new Error(`Failed to fetch BOM.xlsm: ${response.status}`);
            }

            const arrayBuffer = await response.arrayBuffer();
            const workbook = XLSX.read(arrayBuffer, { type: 'array' });

            // Find Pricing sheet
            const pricingSheet = workbook.Sheets['Pricing'];
            if (!pricingSheet) {
                throw new Error('Pricing sheet not found in BOM.xlsm');
            }

            // Parse sheet to JSON (with headers)
            const rows = XLSX.utils.sheet_to_json(pricingSheet, {
                header: 1, // Return array of arrays
                defval: null
            });

            // Build external BOM lookup maps from rows
            // Column mapping (0-indexed):
            // A (0) = SAP ID
            // C (2) = Part Number
            // D (3) = Description
            // E (4) = Abbreviation (Component Name)
            // F (5) = Price
            const byExactName = new Map();
            const byNormAbbrev = new Map();
            const byPartNumber = new Map();
            const bySap = new Map();
            const externalEntries = [];

            for (let i = 6; i < rows.length; i++) { // Start after header row
                const row = rows[i];
                if (!row || !row[4]) continue; // Skip if no component name

                const componentName = String(row[4]).trim();
                if (!componentName) continue;

                const rawSap = row[0] != null ? String(row[0]).trim() : '';
                const sapId = (!rawSap || rawSap === '44') ? 'TBD' : rawSap;
                const rawPart = row[2] != null ? String(row[2]).trim() : '';
                const partNumber = rawPart || 'TBD';
                const description = row[3] != null ? String(row[3]).trim() : '';
                const parsedPrice = typeof row[5] === 'number'
                    ? row[5]
                    : (row[5] != null && String(row[5]).trim() !== '' && Number.isFinite(Number(row[5]))
                        ? Number(row[5])
                        : 0);

                // Determine category based on component name
                let category = 'Other';
                if (componentName.includes('WCC') || componentName.includes('TCC') ||
                    componentName.includes('TCE') || componentName.includes('MA-B5LT') ||
                    componentName.includes('TWCC')) {
                    category = 'Card';
                } else if (componentName.includes('SFP') || componentName.includes('XFP') ||
                    componentName.includes('CFP') || componentName.includes('QSFP')) {
                    category = 'Optic';
                }

                const entry = {
                    componentName,
                    category,
                    description,
                    partNumber,
                    sap: sapId,
                    price: parsedPrice
                };

                externalEntries.push(entry);
                if (!byExactName.has(componentName)) byExactName.set(componentName, entry);

                const normAbbrev = normalizeOpticAbbrev(componentName);
                if (normAbbrev && !byNormAbbrev.has(normAbbrev)) byNormAbbrev.set(normAbbrev, entry);

                if (partNumber !== 'TBD' && !byPartNumber.has(partNumber)) byPartNumber.set(partNumber, entry);
                if (sapId !== 'TBD' && !bySap.has(sapId)) bySap.set(sapId, entry);
            }

            // Merge external rows onto fallback keys (preserving canonical keys used by UI/saved configs)
            const merged = {};
            const matchedExternal = new Set();

            Object.entries(fallbackDatabase).forEach(([key, fb]) => {
                const normKeyAbbrev = normalizeOpticAbbrev(key);
                const ext = byExactName.get(key)
                    || byNormAbbrev.get(normKeyAbbrev)
                    || (fb.partNumber && fb.partNumber !== 'TBD' ? byPartNumber.get(fb.partNumber) : null)
                    || (fb.sap && fb.sap !== 'TBD' ? bySap.get(fb.sap) : null);

                if (ext) {
                    matchedExternal.add(ext);
                    merged[key] = {
                        category: fb.category || ext.category,
                        description: ext.description || fb.description,
                        partNumber: (ext.partNumber && ext.partNumber !== 'TBD') ? ext.partNumber : fb.partNumber,
                        sap: (ext.sap && ext.sap !== 'TBD') ? ext.sap : fb.sap,
                        price: (ext.price === 0 && fb.price > 0) ? fb.price : ext.price
                    };
                } else {
                    merged[key] = { ...fb };
                }
            });

            // Include any unmatched external rows under their raw componentName
            externalEntries.forEach(ext => {
                if (!matchedExternal.has(ext) && !merged[ext.componentName]) {
                    merged[ext.componentName] = {
                        category: ext.category,
                        description: ext.description,
                        partNumber: ext.partNumber,
                        sap: ext.sap,
                        price: ext.price
                    };
                }
            });

            cachedBomDatabase = merged;

            console.log(`[BOM] Loaded ${externalEntries.length} items from external BOM.xlsm`);
            return cachedBomDatabase;

        } catch (error) {
            console.warn('[BOM] Failed to load external BOM, using fallback:', error.message);
            cachedBomDatabase = fallbackDatabase;
            return cachedBomDatabase;
        } finally {
            loadingPromise = null;
        }
    })();

    return loadingPromise;
}

/**
 * Look up a BOM database entry by exact key, legacy key mapping, or normalized optic abbreviation
 * @param {Object} db - BOM database object
 * @param {string} partName - Card or optic identifier
 * @returns {Object|null}
 */
export function lookupBomEntry(db, partName) {
    if (!db || !partName) return null;
    if (db[partName]) return db[partName];

    const canonicalKey = normalizeOpticKey(partName);
    if (db[canonicalKey]) return db[canonicalKey];

    const targetAbbrev = normalizeOpticAbbrev(canonicalKey);
    if (!targetAbbrev) return null;

    for (const [key, entry] of Object.entries(db)) {
        if (normalizeOpticAbbrev(key) === targetAbbrev) {
            return entry;
        }
    }

    return null;
}

/**
 * Get the current BOM database (cached or fallback)
 * @returns {Object} - The BOM database
 */
export function getBomDatabase() {
    return cachedBomDatabase || fallbackDatabase;
}

/**
 * Clear the BOM cache (for testing or refresh)
 */
export function clearBomCache() {
    cachedBomDatabase = null;
    loadingPromise = null;
}

