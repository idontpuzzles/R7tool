import * as XLSX from 'xlsx';
import { bomDatabase as fallbackDatabase } from '../data/r7Data';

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

            // Build BOM database from rows
            // Column mapping (0-indexed):
            // A (0) = SAP ID
            // C (2) = Part Number
            // D (3) = Description
            // E (4) = Abbreviation (Component Name)
            // F (5) = Price
            const bomDatabase = {};

            for (let i = 6; i < rows.length; i++) { // Start after header row
                const row = rows[i];
                if (!row || !row[4]) continue; // Skip if no component name

                const componentName = String(row[4]).trim();
                if (!componentName) continue;

                const sapId = row[0] ? String(row[0]) : 'TBD';
                const partNumber = row[2] ? String(row[2]) : 'TBD';
                const description = row[3] ? String(row[3]) : '';
                const price = typeof row[5] === 'number' ? row[5] : 0;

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

                bomDatabase[componentName] = {
                    category,
                    description,
                    partNumber,
                    sap: sapId,
                    price
                };
            }

            // Merge with fallback to ensure we have all entries
            // External file takes priority
            cachedBomDatabase = { ...fallbackDatabase, ...bomDatabase };

            console.log(`[BOM] Loaded ${Object.keys(bomDatabase).length} items from external BOM.xlsm`);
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
