export const SHELF_BUILD_SPECS = {
    '1HU': {
        model: 'SH1HU-R/PF',
        family: 'F7',
        capacity: 2,
        fillerKey: 'DM/5HU',
        defaultPower: 'DC_200',
        powerOptions: [
            { id: 'DC_200', label: 'DC 200W (Standard)' },
            { id: 'AC_200', label: 'AC 200W (+Grounding)' }
        ]
    },
    '1HU-PASSIVE': {
        model: 'SH1HU/PASSIVE/FT',
        family: 'Passive',
        capacity: 4,
        fillerKey: null,
        defaultPower: 'NONE',
        powerOptions: [
            { id: 'NONE', label: 'Passive (No Power)' }
        ]
    },
    '3HU': {
        model: 'SH3',
        family: 'F8',
        capacity: 4,
        fillerKey: 'F8/SC-TM',
        defaultPower: 'DC_900',
        powerOptions: [
            { id: 'DC_900', label: 'DC (Standard)' },
            { id: 'AC_DISABLED', label: 'AC (Not Supported in v12.5)' }
        ]
    },
    '7HU': {
        model: 'SH7HU',
        family: 'F7',
        capacity: 16,
        fillerKey: 'DM/5HU',
        defaultPower: 'DC_800',
        powerOptions: [
            { id: 'DC_800', label: 'DC 800W (Preferred)' },
            { id: 'DC_400', label: 'DC 400W (Legacy / $0)' },
            { id: 'AC_800', label: 'AC 800W (+Grounding)' }
        ]
    },
    '9HU': {
        model: 'SH9HU',
        family: 'F7',
        capacity: 16,
        fillerKey: 'DM/5HU',
        defaultPower: 'DC_1000',
        powerOptions: [
            { id: 'DC_1000', label: 'DC 1000W (Standard)' },
            { id: 'AC_1000', label: 'AC 1000W (3-PSU — Review)' }
        ]
    },
    '12HU': {
        model: 'SH12',
        family: 'F8',
        capacity: 20,
        fillerKey: 'F8/SC-TM',
        defaultPower: 'DC_1200',
        powerOptions: [
            { id: 'DC_1200', label: 'DC (Standard)' },
            { id: 'AC_DISABLED', label: 'AC (Not Supported in v12.5)' }
        ]
    }
};

export const SHELF_HARDWARE_CATALOG = {
    'SH1HU/PASSIVE/FT': {
        category: 'Shelf',
        partNumber: '1078700065',
        sap: '1426541',
        price: 58.53,
        priceStatus: 'CURRENT',
        description: '1HU Passive Shelf (SH1HU/PASSIVE/FT) - 4 Half-Width Slots'
    },
    'SH1HU-R/PF': {
        category: 'Shelf',
        partNumber: '1078700060',
        sap: '1409091',
        price: 425.23,
        priceStatus: 'CURRENT',
        description: '1RU F7 Active Shelf Chassis (SH1HU-R/PF)'
    },
    'FAN/1HU': {
        category: 'Fan',
        partNumber: '1042700020',
        sap: '1409129',
        price: 48.64,
        priceStatus: 'CURRENT',
        description: '1HU Field-Replaceable Fan Module'
    },
    'PSU/1HU-R-DC-200': {
        category: 'Power',
        partNumber: '1040700012',
        sap: '1409105',
        price: 224.13,
        priceStatus: 'CURRENT',
        description: '1HU 200W DC Redundant Power Supply'
    },
    'CBL/DC/300/3AWG14/PHX/R-/B+': {
        category: 'Cable',
        partNumber: '1036700026',
        sap: '1379728',
        price: 30.86,
        priceStatus: 'CURRENT',
        description: 'DC Power Lead (AWG14 Phoenix) for 1HU 200W DC PSU'
    },
    'PSU/1HU-R-AC-200': {
        category: 'Power',
        partNumber: '1040700011',
        sap: '1393877',
        price: 130.89,
        priceStatus: 'CURRENT',
        description: '1HU 200W AC Redundant Power Supply'
    },
    'CBL/AC/250/ST/US': {
        category: 'Cable',
        partNumber: '1036000632',
        sap: '1429801',
        price: 6.39,
        priceStatus: 'CURRENT',
        description: 'AC Power Cord (US Straight) for 1HU AC PSU'
    },
    'ADPT/PWR/ACPE/GRD': {
        category: 'Power',
        partNumber: '1036000686',
        sap: '1404793',
        price: 133.68,
        priceStatus: 'CURRENT',
        description: 'Required AC PSU Grounding Adapter'
    },
    'SH7HU': {
        category: 'Shelf',
        partNumber: '0078700101',
        sap: '1426203',
        price: 353.28,
        priceStatus: 'CURRENT',
        description: '7RU F7 Shelf Chassis (SH7HU)'
    },
    'FAN/PLUG-IN': {
        category: 'Fan',
        partNumber: '0042700001',
        sap: '1426177',
        price: 254.51,
        priceStatus: 'CURRENT',
        description: '7HU Plug-In Shelf Fan Module'
    },
    'PSU/7HU-DC': {
        category: 'Power',
        partNumber: '0040700001',
        sap: '1426099',
        price: 0.00,
        priceStatus: 'ZERO_UNPRICED',
        description: '7HU 400W DC Power Supply (Legacy / Unpriced Stock)'
    },
    'CBL/DC/300/3AWG14/FLT/R-/B+': {
        category: 'Cable',
        partNumber: '1036700023',
        sap: '1413784',
        price: 23.71,
        priceStatus: 'CURRENT',
        description: 'DC Power Lead (AWG14 Flat) for 7HU 400W DC PSU'
    },
    'PSU/7HU-DC-800': {
        category: 'Power',
        partNumber: '1040700005',
        sap: '1393830',
        price: 200.18,
        priceStatus: 'CURRENT',
        description: '7HU 800W DC Growth Power Supply'
    },
    'CBL/DC/300/3AWG10/SUB-D/R-/B+': {
        category: 'Cable',
        partNumber: '1036700041',
        sap: '1382480',
        price: 52.48,
        priceStatus: 'CURRENT',
        description: 'DC Power Lead (AWG10 Sub-D) for 800W/900W DC PSU'
    },
    'PSU/7HU-AC-800': {
        category: 'Power',
        partNumber: '1040700006',
        sap: '1393838',
        price: 192.82,
        priceStatus: 'CURRENT',
        description: '7HU 800W AC High-Power PSU'
    },
    'CBL/AC/250/RA/US': {
        category: 'Cable',
        partNumber: '1036000631',
        sap: '1429775',
        price: 6.68,
        priceStatus: 'CURRENT',
        description: 'AC Power Cord (Right-Angle US) for 7HU AC PSU'
    },
    'SH9HU': {
        category: 'Shelf',
        partNumber: '1078700121',
        sap: '1415244',
        price: 492.90,
        priceStatus: 'CURRENT',
        description: '9RU F7 Shelf Chassis (SH9HU)'
    },
    'CEM/9HU': {
        category: 'Common',
        partNumber: '1063708416',
        sap: '1415290',
        price: 298.67,
        priceStatus: 'CURRENT',
        description: '9HU Common Equipment Module'
    },
    'FAN/9HU': {
        category: 'Fan',
        partNumber: '1042700011',
        sap: '1415319',
        price: 82.32,
        priceStatus: 'CURRENT',
        description: '9HU Shelf Fan Tray'
    },
    'COVER EXTENSION/7HU/9HU': {
        category: 'Hardware',
        partNumber: '1013700009',
        sap: '1409356',
        price: 3.85,
        priceStatus: 'CURRENT',
        description: '7HU/9HU Shelf Cover Extension'
    },
    'NEBS-KIT/9HU': {
        category: 'Hardware',
        partNumber: '1013700012',
        sap: '1400699',
        price: 4.84,
        priceStatus: 'CURRENT',
        description: '9HU NEBS Upgrade Kit'
    },
    'PSU/9HU-DC': {
        category: 'Power',
        partNumber: '1040700041',
        sap: '1415262',
        price: 207.48,
        priceStatus: 'CURRENT',
        description: '9HU 1000W DC Power Supply'
    },
    'CBL/DC/300/2AWG8/SUB-D/R-/B+': {
        category: 'Cable',
        partNumber: '1036700035',
        sap: '1400620',
        price: 71.44,
        priceStatus: 'CURRENT',
        description: 'DC Power Lead (2-Wire AWG8 Sub-D) for 9HU DC PSU'
    },
    'PSU/9HU-AC': {
        category: 'Power',
        partNumber: '1040700042',
        sap: '1512107',
        price: 193.99,
        priceStatus: 'CURRENT',
        description: '9HU 1000W AC Power Supply'
    },
    'CBL/AC/250/RA-C19/US': {
        category: 'Cable',
        partNumber: '1036000639',
        sap: '1478957',
        price: 19.14,
        priceStatus: 'CURRENT',
        description: 'AC Power Cord (Right-Angle C19 US) for 9HU AC PSU'
    },
    'SCU-II': {
        category: 'Control',
        partNumber: '1063708423',
        sap: '1451018',
        price: 289.40,
        priceStatus: 'CURRENT',
        description: 'F7 Shelf Controller Unit II (1 per F7 shelf)'
    },
    'NCU-3': {
        category: 'Control',
        partNumber: '1063708415',
        sap: '1496600',
        price: 498.90,
        priceStatus: 'CURRENT',
        description: 'F7 Node Controller Unit III (1 per NE on Master Shelf)'
    },
    'DM/2HU5': {
        category: 'Filler',
        partNumber: '0063709902',
        sap: '1429669',
        price: 19.07,
        priceStatus: 'CURRENT',
        description: 'F7 Common-Slot Filler (NCU-3 Absent on Expansion Shelf)'
    },
    'DM/5HU': {
        category: 'Filler',
        partNumber: '0063709901',
        sap: '1426032',
        price: 6.31,
        priceStatus: 'CURRENT',
        description: 'F7 Traffic-Slot Filler Panel (Empty Slots)'
    },
    'SH3': {
        category: 'Shelf',
        partNumber: '1078800022',
        sap: '1472009',
        price: 517.11,
        priceStatus: 'CURRENT',
        description: '3RU F8 High-Density Subtending Chassis (SH3)'
    },
    'CEM-7': {
        category: 'Common',
        partNumber: '1063801056',
        sap: '1472010',
        price: 237.14,
        priceStatus: 'CURRENT',
        description: 'SH3 Common Equipment Interface'
    },
    'ECM-2': {
        category: 'Control',
        partNumber: '1063801012',
        sap: '1471988',
        price: 605.45,
        priceStatus: 'CURRENT',
        description: 'F8 Element Controller Module'
    },
    'FTM-7': {
        category: 'Fan',
        partNumber: '1042800023',
        sap: '1472011',
        price: 149.63,
        priceStatus: 'CURRENT',
        description: 'SH3 Fan Tray Module'
    },
    'SC-XCM': {
        category: 'Filler',
        partNumber: '1063801092',
        sap: '1472001',
        price: 7.24,
        priceStatus: 'CURRENT',
        description: 'F8 Unused ECM/SCM Controller Slot Cover'
    },
    'F8/SC-TM': {
        category: 'Filler',
        partNumber: '1063801091',
        sap: '1472000',
        price: 6.02,
        priceStatus: 'CURRENT',
        description: 'F8 Traffic-Slot Cover (Empty Slots)'
    },
    'PSM-DC7': {
        category: 'Power',
        partNumber: '1040800055',
        sap: '1472012',
        price: 185.90,
        priceStatus: 'CURRENT',
        description: 'SH3 Certified 900W-Class DC Power Module'
    },
    'F7/SW BASIC SH3': {
        category: 'Software',
        partNumber: '1091701206',
        sap: 'TBD',
        price: null,
        priceStatus: 'TBD',
        description: 'SH3 Optional Shelf RTU Software License'
    },
    'SH12': {
        category: 'Shelf',
        partNumber: '1078800021',
        sap: '1472002',
        price: 2121.26,
        priceStatus: 'CURRENT',
        description: '12RU F8 Gateway Subtending Chassis (SH12)'
    },
    'CEM-2': {
        category: 'Common',
        partNumber: '1063800022',
        sap: '1472003',
        price: 360.00,
        priceStatus: 'CURRENT',
        description: 'SH12 Common Equipment Interface'
    },
    'SCM-2': {
        category: 'Control',
        partNumber: '1063801022',
        sap: 'TBD',
        price: null,
        priceStatus: 'TBD',
        description: 'SH12 Sub-Shelf Controller Module (2nd+ SH12 at Site)'
    },
    'FTM-2': {
        category: 'Fan',
        partNumber: '1042800022',
        sap: '1472004',
        price: 183.34,
        priceStatus: 'CURRENT',
        description: 'SH12 Fan Tray Module'
    },
    'HDSCM-PN': {
        category: 'Master Link',
        partNumber: '1063708471',
        sap: '1471987',
        price: 264.13,
        priceStatus: 'CURRENT',
        installLocation: 'R7 Master',
        description: 'SH12 Sub-Shelf Communication Module (Installs in R7 Master)'
    },
    'PSM-DC': {
        category: 'Power',
        partNumber: '1040800021',
        sap: '1472005',
        price: 330.04,
        priceStatus: 'CURRENT',
        description: 'SH12 DC Power Supply Module'
    },
    'CBLZ/DC/3M/2AWG8/SUB-D2/R-/B+': {
        category: 'Cable',
        partNumber: '1036800048',
        sap: '1472023',
        price: 38.98,
        priceStatus: 'CURRENT',
        description: 'SH12 DC Power Lead (2 per PSM-DC)'
    },
    'F7/SW BASIC SH12': {
        category: 'Software',
        partNumber: '1091701203',
        sap: 'TBD',
        price: null,
        priceStatus: 'TBD',
        description: 'SH12 Optional Shelf RTU Software License'
    },
    'SFP/2G1/850I/MM/LC': {
        category: 'Control Link',
        partNumber: '0061705844',
        sap: '1426912',
        price: 18.91,
        priceStatus: 'CURRENT',
        description: 'SCU-II Optical Expansion SFP (850nm MM LC)'
    },
    'J/MM62/LC/DUP/0090/RED': {
        category: 'Cable',
        partNumber: '0051002118',
        sap: '1466484',
        price: 13.22,
        priceStatus: 'CURRENT',
        description: '0.9m Red Multimode Duplex Fiber Jumper (F7 Expansion)'
    },
    'J/MM62/LC/DUP/0500/RED': {
        category: 'Cable',
        partNumber: '0051002123',
        sap: '1466506',
        price: 12.90,
        priceStatus: 'CURRENT',
        description: '5.0m Red Multimode Duplex Fiber Jumper (F7 Expansion)'
    },
    'OSCM-PN': {
        category: 'NE Control',
        partNumber: '1063708463',
        sap: '1426422',
        price: 437.23,
        priceStatus: 'CURRENT',
        description: 'Out-of-Band Optical Supervisory Channel Module (1 per NE)'
    },
    'SFP/FE/C1510V/SM/LC': {
        category: 'OSC Optic',
        partNumber: '1061706193',
        sap: '1426464',
        price: 24.15,
        priceStatus: 'CURRENT',
        description: '1510nm OSC Pluggable Transceiver (1 per OSC Path)'
    },
    'OSFM+#1510': {
        category: 'OSC Filter',
        partNumber: '1063708481',
        sap: '1426515',
        price: 201.12,
        priceStatus: 'CURRENT',
        description: '1510nm Optical Supervisory Filter Module (1 per OSC Path)'
    }
};

export const BOM_CATEGORY_PRIORITY = {
    Shelf: 0,
    Common: 1,
    Control: 2,
    'NE Control': 3,
    'Master Link': 4,
    Fan: 5,
    Hardware: 6,
    Power: 7,
    Cable: 8,
    'Control Link': 9,
    Filler: 10,
    Software: 11,
    Amplifier: 12,
    DCM: 13,
    Protection: 14,
    Card: 15,
    Optic: 16,
    'OSC Optic': 17,
    'OSC Filter': 18
};
