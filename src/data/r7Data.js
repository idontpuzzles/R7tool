import { SHELF_BUILD_SPECS } from './shelfCatalog';

export const twoSlotCards = [
    "16TCC-PCN-4GUS+10G",
    "10TCE-PCN-16GU+100G",
    "10TCE-PCN-16GU+AES100G-F",
    "WCC-PCN-100G",
    "WCC-PCN-100GB",
    "WCC-PCN-AES100GB-F"
];

export const PASSIVE_SHELF_SIZE = '1HU-PASSIVE';
export const PASSIVE_SHELF_BOM_KEY = 'SH1HU/PASSIVE/FT';
export const passiveCards = ['2PM/SM', '2PM/MM'];
export const commonCards = ['OSCM-PN', 'OSFM+#1510', 'PSCU', 'HDSCM-PN'];
export const amplifierCards = ['EDFA-C-D20-VGC-DM', 'EDFA-C-D20-VLGC-DM'];
export const dcmCards = [
    'DCF-M/010/SSMF',
    'DCF-M/020/SSMF',
    'DCF-M/030/SSMF',
    'DCF-M/040/SSMF',
    'DCF-M/050/SSMF'
];
export const OSC_OPTIC_KEY = '(1061706193) SFP/FE/C1510V/SM/LC';

export function isPassiveCard(cardType) {
    return passiveCards.includes(cardType);
}

export function isCommonCard(cardType) {
    return commonCards.includes(cardType);
}

export function isAmplifierCard(cardType) {
    return amplifierCards.includes(cardType);
}

export function isDcmCard(cardType) {
    return dcmCards.includes(cardType);
}

export function isOscmCard(cardType) {
    return cardType === 'OSCM-PN';
}

export function isNoOpticModule(cardType) {
    return (
        isPassiveCard(cardType) ||
        isAmplifierCard(cardType) ||
        isDcmCard(cardType) ||
        ['OSFM+#1510', 'PSCU', 'HDSCM-PN'].includes(cardType)
    );
}

export function isPassiveShelf(size) {
    return size === PASSIVE_SHELF_SIZE;
}

export const powerDraw = {
    "2TWCC-PCN-2G7U": "30W",
    "16TCC-PCN-4GUS+10G": "90W",
    "2WCC-PCN-10G": "45W",
    "4WCC-PCN-10G": "55W",
    "10TCE-PCN-16GU+100G": "100W",
    "9TCE-PCN-10GU+AES10G-F": "45W",
    "10TCE-PCN-16GU+AES100G-F": "100W",
    "WCC-PCN-100G": "100W",
    "WCC-PCN-100GB": "90W",
    "WCC-PCN-AES100GB-F": "90W",
    "MA-B5LT": "118W",
    "OSCM-PN": "16W",
    "OSFM+#1510": "2W",
    "PSCU": "N/A",
    "HDSCM-PN": "N/A",
    "EDFA-C-D20-VGC-DM": "26W",
    "EDFA-C-D20-VLGC-DM": "26W",
    "DCF-M/010/SSMF": "0W (Passive)",
    "DCF-M/020/SSMF": "0W (Passive)",
    "DCF-M/030/SSMF": "0W (Passive)",
    "DCF-M/040/SSMF": "0W (Passive)",
    "DCF-M/050/SSMF": "0W (Passive)",
    "2PM/SM": "2W",
    "2PM/MM": "2W"
};

export const cardNotes = {
    "4WCC-PCN-10G": "In 7HU shelf, use slots 3-4, 9-11, 16-18",
    "2TWCC-PCN-2G7U": "if MUXW is selected, install the network optic in NW",
    "9TCE-PCN-10GU+AES10G-F": "Current guidance limits use to a single transponder port/customer",
    "10TCE-PCN-16GU+AES100G-F": "Engineering review is required before deployment; FIPS encryption requires #DCTC optic (1061700619)",
    "WCC-PCN-AES100GB-F": "FIPS encryption requires #DCTC optic (1061700619)",
    "MA-B5LT": "Please refer to documentation for optic slotting guidelines",
    "OSCM-PN": "Optical supervisory channel module (1 per NE; up to 2x 1510nm SFP/FE/C1510V/SM/LC optics)",
    "OSFM+#1510": "1510nm OSC filter module (no pluggable optics)",
    "PSCU": "Passive Shelf Control Unit (monitors connected passive shelf filters/DCMs)",
    "HDSCM-PN": "Installs in R7 Master shelf to connect SH12 sub-shelf (2x FE management SFPs per LLD)",
    "EDFA-C-D20-VGC-DM": "Variable-gain C-band EDFA optical amplifier (no pluggable optics)",
    "EDFA-C-D20-VLGC-DM": "Low-gain pre/post C-band EDFA optical amplifier (no pluggable optics)",
    "DCF-M/010/SSMF": "Managed 10km SMF dispersion compensation module (passive)",
    "DCF-M/020/SSMF": "Managed 20km SMF dispersion compensation module (passive)",
    "DCF-M/030/SSMF": "Managed 30km SMF dispersion compensation module (passive)",
    "DCF-M/040/SSMF": "Managed 40km SMF dispersion compensation module (passive)",
    "DCF-M/050/SSMF": "Managed 50km SMF dispersion compensation module (passive)",
    "2PM/SM": "Passive single-mode two-port protection module (no pluggable optics)",
    "2PM/MM": "Passive multimode two-port protection module (no pluggable optics)"
};

export const gigeNetworkOptics = [
    "SFP/2G5U/D1530.33U/SM/LC#D02", "SFP/2G5U/D1531.12U/SM/LC#D03", "SFP/2G5U/D1531.90U/SM/LC#D04", "SFP/2G5U/D1532.68U/SM/LC#DC1",
    "SFP/2G5U/D1533.47U/SM/LC#D05", "SFP/2G5U/D1534.25U/SM/LC#D06", "SFP/2G5U/D1535.04U/SM/LC#D07", "SFP/2G5U/D1535.82U/SM/LC#D08",
    "SFP/2G5U/D1536.61U/SM/LC#DC2", "SFP/2G5U/D1537.40U/SM/LC#D09", "SFP/2G5U/D1538.19U/SM/LC#D10", "SFP/2G5U/D1538.98U/SM/LC#D11",
    "SFP/2G5U/D1539.77U/SM/LC#D12", "SFP/2G5U/D1540.56U/SM/LC#DC3", "SFP/2G5U/D1541.35U/SM/LC#D13", "SFP/2G5U/D1542.14U/SM/LC#D14",
    "SFP/2G5U/D1542.94U/SM/LC#D15", "SFP/2G5U/D1543.73U/SM/LC#D16", "SFP/2G5U/D1544.53U/SM/LC#DC4", "SFP/2G5U/D1545.32U/SM/LC#DC9",
    "SFP/2G5U/D1546.12U/SM/LC#DC5", "SFP/2G5U/D1546.92U/SM/LC#D17", "SFP/2G5U/D1547.72U/SM/LC#D18", "SFP/2G5U/D1548.51U/SM/LC#D19",
    "SFP/2G5U/D1549.32U/SM/LC#D20", "SFP/2G5U/D1550.12U/SM/LC#DC6", "SFP/2G5U/D1550.92U/SM/LC#D21", "SFP/2G5U/D1551.72U/SM/LC#D22",
    "SFP/2G5U/D1552.52U/SM/LC#D23", "SFP/2G5U/D1553.33U/SM/LC#D24", "SFP/2G5U/D1554.13U/SM/LC#DC7", "SFP/2G5U/D1554.94U/SM/LC#D25",
    "SFP/2G5U/D1555.75U/SM/LC#D26", "SFP/2G5U/D1556.56U/SM/LC#D27", "SFP/2G5U/D1557.36U/SM/LC#D28", "SFP/2G5U/D1558.17U/SM/LC#DC8",
    "SFP/2G5U/D1558.98U/SM/LC#D29", "SFP/2G5U/D1559.79U/SM/LC#D30", "SFP/2G5U/D1560.61U/SM/LC#D31", "SFP/2G5U/D1561.42U/SM/LC#D32"
];

export const gigeBidiNetworkOptics = [
    "(1061705876) SFP/GBE/B1310S/SM/LC",
    "(1061705877) SFP/GBE/B1490S/SM/LC",
    "(1061705874) SFP/GBE/B1310L/SM/LC",
    "(1061705875) SFP/GBE/B1490L/SM/LC"
];

export const channels = [
    "C1-D02-1530.33-195.9", "C2-D03-1531.12-195.8", "C3-D04-1531.9-195.7", "C4-DC1-1532.68-195.6",
    "C5-D05-1533.47-195.5", "C6-D06-1534.25-195.4", "C7-D07-1535.04-195.3", "C8-D08-1535.82-195.2",
    "C9-DC2-1536.61-195.1", "C10-D09-1537.4-195", "C11-D10-1538.19-194.9", "C12-D11-1538.98-194.8",
    "C13-D12-1539.77-194.7", "C14-DC3-1540.56-194.6", "C15-D13-1541.35-194.5", "C16-D14-1542.14-194.4",
    "C17-D15-1542.94-194.3", "C18-D16-1543.73-194.2", "C19-DC4-1544.53-194.1", "C20-DC9-1545.32-194",
    "C21-DC5-1546.12-193.9", "C22-D17-1546.92-193.8", "C23-D18-1547.72-193.7", "C24-D19-1548.52-193.6",
    "C25-D20-1549.32-193.5", "C26-DC6-1550.12-193.4", "C27-D21-1550.92-193.3", "C28-D22-1551.72-193.2",
    "C29-D23-1552.52-193.1", "C30-D24-1553.33-193", "C31-DC7-1554.13-192.9", "C32-D25-1554.94-192.8",
    "C33-D26-1555.75-192.7", "C34-D27-1556.56-192.6", "C35-D28-1557.36-192.5", "C36-DC8-1558.17-192.4",
    "C37-D29-1558.98-192.3", "C38-D30-1559.79-192.2", "C39-D31-1560.61-192.1", "C40-D32-1561.42-192"
];

export const pathTemplates = {
    "2TWCC-PCN-2G7U": ["2.5GIG, 2TRANS: T1489/2.5GIG/NETWORK/FUNCTIONAL CHANNEL//MOVAZ/ADVA", "GIG-E: T1491/GIG-E/NETWORK/FUNCTIONAL CHANNEL//MOVAZ/ADVA"],
    "16TCC-PCN-4GUS+10G": ["2.5GIG, 2TRANS: T1489/2.5GIG/NETWORK/FUNCTIONAL CHANNEL//MOVAZ/ADVA", "GIG-E: T1491/GIG-E/NETWORK/FUNCTIONAL CHANNEL//MOVAZ/ADVA"],
    "2WCC-PCN-10G": ["- T1488/10GIG/NETWORK/FUNCTIONAL CHANNEL//MOVAZ/ADVA"],
    "4WCC-PCN-10G": ["- T1488/10GIG/NETWORK/FUNCTIONAL CHANNEL//MOVAZ/ADVA"],
    "10TCE-PCN-16GU+100G": ["- T1488/10GIG/NETWORK/FUNCTIONAL CHANNEL//MOVAZ/ADVA"],
    "9TCE-PCN-10GU+AES10G-F": ["- T1488/10GIG/NETWORK/FUNCTIONAL CHANNEL//MOVAZ/ADVA"],
    "10TCE-PCN-16GU+AES100G-F": ["- T1488/10GIG/NETWORK/FUNCTIONAL CHANNEL//MOVAZ/ADVA"],
    "WCC-PCN-100G": ["T2803/100GIG/NETWORK/FUNCTIONAL CHANNEL/ADVA R7 100GIG FC/MOVAZ/ADVA"],
    "WCC-PCN-100GB": ["T2803/100GIG/NETWORK/FUNCTIONAL CHANNEL/ADVA R7 100GIG FC/MOVAZ/ADVA"],
    "WCC-PCN-AES100GB-F": ["T2803/100GIG/NETWORK/FUNCTIONAL CHANNEL/ADVA R7 100GIG FC/MOVAZ/ADVA"],
    "MA-B5LT": ["OTU4-100G: T5044/OTU4/NETWORK/FUNCTIONAL CHANNEL/ODU4/MOVAZ/ADVA", "40GIG: T3147/40GIG/NETWORK/FUNCTIONAL CHANNEL//MOVAZ/ADVA", "OTU2-10G: T5045/OTU2/NETWORK/FUNCTIONAL CHANNEL/ODU2/MOVAZ/ADVA"]
};

export const networkOpticOptions = {
    "2TWCC-PCN-2G7U": [], // Special: gigeNetworkOptics & gigeBidiNetworkOptics
    "16TCC-PCN-4GUS+10G": ["(1061702000) SFP+/11GU/DCTV/SM/LC"],
    "2WCC-PCN-10G": ["(1061701400) XFP/11G/DCTV/SM/LC"],
    "4WCC-PCN-10G": ["(1061702000) SFP+/11GU/DCTV/SM/LC"],
    "10TCE-PCN-16GU+100G": ["(1061700619) CFP/112G/#DCTC/SM/LC", "(1061700634) CFP/112G/#DCTCL/SM/LC", "(1061700635) CFP/112G/#DCTCA/SM/LC"],
    "10TCE-PCN-16GU+AES100G-F": ["(1061700619) CFP/112G/#DCTC/SM/LC"],
    "WCC-PCN-100G": ["(1061700619) CFP/112G/#DCTC/SM/LC", "(1061700634) CFP/112G/#DCTCL/SM/LC", "(1061700635) CFP/112G/#DCTCA/SM/LC"],
    "WCC-PCN-100GB": ["(1061700619) CFP/112G/#DCTC/SM/LC", "(1061700634) CFP/112G/#DCTCL/SM/LC", "(1061700635) CFP/112G/#DCTCA/SM/LC"],
    "9TCE-PCN-10GU+AES10G-F": ["(1061702000) SFP+/11GU/DCTV/SM/LC"],
    "WCC-PCN-AES100GB-F": ["(1061700619) CFP/112G/#DCTC/SM/LC"],
    "MA-B5LT": ["(1061700645-01) CFP2/224G/#DCTC2/SM/LC", "(1061700633) CFP2/224G/#DCTCB/SM/LC"],
    "OSCM-PN": [OSC_OPTIC_KEY]
};

const tce100gClientOptics = [
    "(1061701865) SFP+CDR/10GU/850I/MM/LC",
    "(1061701863) SFP+CDR/11GU/1310S/SM/LC",
    "(1061702395) SFP+CDR/11GU/C1550L/SM/LC",
    "(1061701883) SFP+CDR/11GU/C1270S/SM/LC",
    "(1061701884) SFP+CDR/11GU/C1290S/SM/LC",
    "(1061701885) SFP+CDR/11GU/C1310S/SM/LC",
    "(1061701886) SFP+CDR/11GU/C1330S/SM/LC"
];

export const clientOpticOptions = {
    "2TWCC-PCN-2G7U": ["(0061705844) SFP/2G1/850I/MM/LC", "(0061705805) SFP/2G5U/1310S/SM/LC", "(0061704495) SFP/2G5U/C1550V/SM/LC"],
    "16TCC-PCN-4GUS+10G": ["(0061705844) SFP/2G1/850I/MM/LC", "(0061705805) SFP/2G5U/1310S/SM/LC", "(0061704495) SFP/2G5U/C1550V/SM/LC"],
    "2WCC-PCN-10G": [
        "(0061701825) XFP/10G/850I/MM/LC",
        "(0061701811) XFP/11G/1310S/SM/LC",
        "(0061701812) XFP/11G/1550L/SM/LC",
        "(1061701895) XFP/11G/B1270S/SM/LC/TIN",
        "(1061701896) XFP/11G/B1330S/SM/LC/TIN",
        "(1061701893) XFP/11G/B1270L/SM/LC/TIN",
        "(1061701894) XFP/11G/B1330L/SM/LC/TIN",
        "(1061701876) XFP/11GU/B1490V/SM/LC",
        "(1061701875) XFP/11GU/B1550V/SM/LC"
    ],
    "4WCC-PCN-10G": [
        "(1061701854) SFP+/11G/850I/MM/LC",
        "(1061701850) SFP+/11GU/1310S/SM/LC",
        "(1061702195) SFP+/11GU/C1550L/SM/LC",
        "(1061701871) SFP+CDR/11GU/B1270S/SM/LC",
        "(1061701872) SFP+CDR/11GU/B1330S/SM/LC",
        "(1061701873) SFP+CDR/11GU/B1270L/SM/LC",
        "(1061701874) SFP+CDR/11GU/B1330L/SM/LC",
        "(1061702097) SFP+/11GU/B1490V/SM/LC",
        "(1061702098) SFP+/11GU/B1550V/SM/LC"
    ],
    "10TCE-PCN-16GU+100G": [...tce100gClientOptics],
    "10TCE-PCN-16GU+AES100G-F": [...tce100gClientOptics],
    "WCC-PCN-100G": ["(1061700655) CFP/112G/LR4/SM/LC", "(1061700656) CFP/112G/SR10/MM/MPO"],
    "WCC-PCN-100GB": ["(1061800720-11) QSFP28/112G/LR4/SM/LC", "(1061800750) QSFP28/106G/LR/SM/LC", "(1061800724) QSFP28/112G/SR4/MM/MPO", "(1061800756) QSFP28/103G/CWDM4/SM/LC"],
    "9TCE-PCN-10GU+AES10G-F": ["(1061701854) SFP+/11G/850I/MM/LC", "(1061701850) SFP+/11GU/1310S/SM/LC", "(1061702395) SFP+CDR/11GU/C1550L/SM/LC"],
    "WCC-PCN-AES100GB-F": ["(1061800720-11) QSFP28/112G/LR4/SM/LC", "(1061800724) QSFP28/112G/SR4/MM/MPO", "(1061800756) QSFP28/103G/CWDM4/SM/LC"],
    "MA-B5LT": [
        "(1061800720-11) QSFP28/112G/LR4/SM/LC",
        "(1061800724) QSFP28/112G/SR4/MM/MPO",
        "(1061800756) QSFP28/103G/CWDM4/SM/LC",
        "(1061800780-11) QSFP10/11G/4LR/SM/MPO",
        "(1061800600-03) QSFP28/112G/ZR+/SM/LC"
    ]
};

export const cardPortDefinitions = {
    "default": [{ net: null, client: null, name: "Port 1" }],
    "2TWCC-PCN-2G7U": [
        { net: "NE", client: null, name: "Port 1 (NE)" },
        { net: "NW", client: null, name: "Port 2 (NW)" }
    ],
    "16TCC-PCN-4GUS+10G": [
        { net: "NE", client: null, name: "Port 1 (NE)" },
        { net: "NW", client: null, name: "Port 2 (NW)" }
    ],
    "2WCC-PCN-10G": [
        { net: "NE", client: "C1", name: "Port 1 (NE/C1)" },
        { net: "NW", client: "C2", name: "Port 2 (NW/C2)" }
    ],
    "4WCC-PCN-10G": [
        { net: "N1", client: "C1", name: "Port 1 (N1/C1)" },
        { net: "N2", client: "C2", name: "Port 2 (N2/C2)" },
        { net: "N3", client: "C3", name: "Port 3 (N3/C3)" },
        { net: "N4", client: "C4", name: "Port 4 (N4/C4)" }
    ],
    "9TCE-PCN-10GU+AES10G-F": [
        { net: "N1", client: "C1", name: "Port 1 (N1/C1)" }
    ],
    "WCC-PCN-100G": [
        { net: "N", client: "C1", name: "Port 1 (N/C1)" }
    ],
    "WCC-PCN-100GB": [
        { net: "N", client: "C1", name: "Port 1 (N/C1)" }
    ],
    "WCC-PCN-AES100GB-F": [
        { net: "N", client: "C1", name: "Port 1 (N/C1)" }
    ],
    "OSCM-PN": [
        { net: "P1", client: null, name: "OSC Port 1 (P1)" },
        { net: "P2", client: null, name: "OSC Port 2 (P2)" }
    ]
};

export const shelfDefinitions = {
    "1HU": {
        disallowedCards: ["MA-B5LT"],
        slots: ["1", "2"],
        getPeerSlot: (slotId) => (slotId === '1' ? '2' : '1'),
    },
    "1HU-PASSIVE": {
        allowedCards: [...passiveCards, ...dcmCards],
        slots: ["1", "2", "3", "4"],
        getPeerSlot: () => null,
    },
    "7HU": {
        disallowedCards: [
            "10TCE-PCN-16GU+100G", "10TCE-PCN-16GU+AES100G-F", "WCC-PCN-100G", "WCC-PCN-100GB", "MA-B5LT", "WCC-PCN-AES100GB-F"
        ],
        cardAllowedSlots: {
            "4WCC-PCN-10G": ["3", "4", "9", "10", "11", "16", "17", "18"]
        },
        slots: ["3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18"],
        getPeerSlot: (slotId) => {
            const num = parseInt(slotId);
            if (num < 3 || num >= 18) return null;
            return (num + 1).toString();
        },
    },
    "9HU": {
        disallowedCards: ["MA-B5LT"],
        slots: ["3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18"],
        getPeerSlot: (slotId) => {
            const num = parseInt(slotId);
            if (num < 3 || num >= 18) return null;
            return (num + 1).toString();
        },
    },
    "3HU": {
        allowedCards: ["MA-B5LT"],
        slots: ["1", "2", "3", "4"],
        getPeerSlot: (slotId) => {
            const num = parseInt(slotId);
            if (num >= 4) return null;
            return (num + 1).toString();
        },
    },
    "12HU": {
        allowedCards: ["MA-B5LT"],
        slots: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20"],
        getPeerSlot: () => null, // No 2-slot cards in 12HU
    }
};

export const bomDatabase = {
    "SH1HU/PASSIVE/FT": { category: "Shelf", description: "1HU Passive Shelf (SH1HU/PASSIVE/FT) - 4 Half-Width Slots", partNumber: "1078700065", sap: "1426541", price: 58.53 },
    "2TWCC-PCN-2G7U": { category: "Card", description: "2-Port 2.7G Core Module, Dual Terminal XPDR or 2-Port MuxPDR, SFP client and network Ifs", partNumber: "1063702200", sap: "1426642", price: 724.00 },
    "16TCC-PCN-4GUS+10G": { category: "Card", description: "16-Port GigE, 10G Metro Core ADM Module with GFP Mapping, for GigE services, with 16x SFP client IFs and 2x SFP+ network IFs, 16TCC-PCN-4GUS+10G", partNumber: "1063701044", sap: "1439313", price: 1903.11 },
    "2WCC-PCN-10G": { category: "Card", description: "10G Channel Card Core Type with 2 pluggable network and 2 pluggable client interfaces", partNumber: "1063701000", sap: "1426657", price: 500.00 },
    "4WCC-PCN-10G": { category: "Card", description: "4-Terminal Core XPDR with 4x SFP+ client IFs and 4x SFP+ network Ifs", partNumber: "1063701002", sap: "1365489", price: 1465.70 },
    "10TCE-PCN-16GU+100G": { category: "Card", description: "10-Port 16G, 100G Universal Enterprise Muxponder with EFEC, 4x 28G Inverse Mux, CFP Pluggable Network IF and SFP+ w/ CDR Pluggable Client IFs (Not Included)", partNumber: "1063700071", sap: "1393651", price: 1875.49 },
    "10TCE-PCN-16GU+AES100G-F": { category: "Card", description: "10-Port 16G, 100G Universal Enterprise Muxponder with AES256 encryption, FIPS compliant, CFP Pluggable Network IF and SFP+ w/ CDR Pluggable Client IFs (Not Included)", partNumber: "1063700077", sap: "1439285", price: 6468.92 },
    "WCC-PCN-100G": { category: "Card", description: "100G Core Transponder, CFP Pluggable Network IF and Client IF (Not Included)", partNumber: "1063700021", sap: "1365514", price: 2570.00 },
    "WCC-PCN-100GB": { category: "Card", description: "WCC-PCN-100GB 1063700023 ADVA OPTICAL NETWORKING", partNumber: "1063700023", sap: "1470524", price: 1463.80 },
    "MA-B5LT": { category: "Card", description: "OpenFabric+ 100G/200G Muxponder MA-B5LT", partNumber: "1063802162", sap: "1472015", price: 3162.95 },
    "9TCE-PCN-10GU+AES10G-F": { category: "Card", description: "10G TDM Card Enterprise Type with AES256 encryption, FIPS compliant, 1-2 pluggable network and 9-8 client IF", partNumber: "1063707672", sap: "1439286", price: 3582.06 },
    "WCC-PCN-AES100GB-F": { category: "Card", description: "100G Channel Card Core Type with AES256 encryption, FIPS compliant, pluggable client and network interface", partNumber: "1063700027", sap: "1439324", price: 5787.60 },
    "OSCM-PN": { category: "Common", description: "Optical Supervisory Channel Module with 2 pluggable network ports (OSCM-PN)", partNumber: "1063708463", sap: "1426422", price: 437.23 },
    "OSFM+#1510": { category: "Common", description: "Optical Supervisory Channel Filter Module, 1510 nm (OSFM+#1510)", partNumber: "1063708481", sap: "1426515", price: 201.12 },
    "PSCU": { category: "Common", description: "Passive Shelf Control Unit (PSCU)", partNumber: "1063708440", sap: "1429603", price: 129.61 },
    "HDSCM-PN": { category: "Master Link", description: "FSP 3000R7 High Density Shelf Connection Module (HDSCM-PN)", partNumber: "1063708471", sap: "1471987", price: 264.13 },
    "EDFA-C-D20-VGC-DM": { category: "Amplifier", description: "Optical Amplifier, Double Stage, 20 dBm max output, variable gain (C-Band) with Dual Monitoring Ports", partNumber: "1063709051", sap: "1429844", price: 1391.91 },
    "EDFA-C-D20-VLGC-DM": { category: "Amplifier", description: "Optical Amplifier, Double Stage, 20 dBm max output, low-gain variable gain (C-Band) with Dual Monitoring Ports", partNumber: "1063709052", sap: "1429870", price: 1383.15 },
    "DCF-M/010/SSMF": { category: "DCM", description: "Managed DCM for SH7HU and SH1HU using dispersion compensating fiber (DCF), SMF 10km", partNumber: "0063709221", sap: "1429913", price: 723.35 },
    "DCF-M/020/SSMF": { category: "DCM", description: "Managed DCM for SH7HU and SH1HU using dispersion compensating fiber (DCF), SMF 20km", partNumber: "0063709222", sap: "1429938", price: 809.91 },
    "DCF-M/030/SSMF": { category: "DCM", description: "Managed DCM for SH7HU and SH1HU using dispersion compensating fiber (DCF), SMF 30km", partNumber: "1063709223", sap: "1429964", price: 896.44 },
    "DCF-M/040/SSMF": { category: "DCM", description: "Managed DCM for SH7HU and SH1HU using dispersion compensating fiber (DCF), SMF 40km", partNumber: "0063709224", sap: "1441252", price: 983.01 },
    "DCF-M/050/SSMF": { category: "DCM", description: "Managed DCM for SH7HU and SH1HU using dispersion compensating fiber (DCF), SMF 50km", partNumber: "1063709225", sap: "1429992", price: 1115.83 },
    "2PM/SM": { category: "Protection", description: "Single-mode two-port protection module (2PM/SM)", partNumber: "0063708903", sap: "1431407", price: 270.64 },
    "2PM/MM": { category: "Protection", description: "Multimode two-port protection module (2PM/MM)", partNumber: "0063708904", sap: "1431433", price: 278.55 },

    "(1061701400) XFP/11G/DCTV/SM/LC": { category: "Optic", description: "Up to 11G XFP DWDM IF, Very Long Reach, C-Band Tunable, 81 Wavelengths", partNumber: "1061701400", sap: "1415603", price: 721.00 },
    "(0061701825) XFP/10G/850I/MM/LC": { category: "Optic", description: "10G XFP I/F for 850nm, intra office reach, 9.953 Gbit/s-10.709 Gbit/s", partNumber: "0061701825", sap: "1425763", price: 41.23 },
    "(0061701811) XFP/11G/1310S/SM/LC": { category: "Optic", description: "11G XFP I/F for 1310nm, standard reach, 9.953 Gbit/s-11.400 Gbit/s", partNumber: "0061701811", sap: "1426745", price: 27.08 },
    "(0061701812) XFP/11G/1550L/SM/LC": { category: "Optic", description: "11G XFP I/F for 1550nm, long reach, 9.953 Gbit/s-11.400 Gbit/s", partNumber: "0061701812", sap: "1426770", price: 167.20 },
    "(1061701895) XFP/11G/B1270S/SM/LC/TIN": { category: "Optic", description: "11G XFP IF, Single-Fiber Bidirectional, 1270 nm Tx / 1330 nm Rx, Short Reach, 9.953 Gbit/s-10.519 Gbit/s", partNumber: "1061701895", sap: "1365340", price: 59.63 },
    "(1061701896) XFP/11G/B1330S/SM/LC/TIN": { category: "Optic", description: "10G XFP IF, Single-Fiber Bidirectional, 1330 nm Tx / 1270 nm Rx, Short Reach, 9.953 Gbit/s-10.519 Gbit/s", partNumber: "1061701896", sap: "1365345", price: 59.63 },
    "(1061701893) XFP/11G/B1270L/SM/LC/TIN": { category: "Optic", description: "11G XFP IF, Single-Fiber Bidirectional, 1270 nm Tx / 1330 nm Rx, Long Reach, 9.953 Gbit/s-10.519 Gbit/s", partNumber: "1061701893", sap: "1365361", price: 106.35 },
    "(1061701894) XFP/11G/B1330L/SM/LC/TIN": { category: "Optic", description: "11G XFP IF, Single-Fiber Bidirectional, 1330 nm Tx / 1270 nm Rx, Long Reach, 9.953 Gbit/s-10.519 Gbit/s", partNumber: "1061701894", sap: "1365366", price: 106.35 },
    "(1061701876) XFP/11GU/B1490V/SM/LC": { category: "Optic", description: "11G XFP IF, Single-Fiber Bidirectional, 1490 nm Tx / 1550 nm Rx, Very Long Reach, 9.953 Gbit/s-11.096 Gbit/s, XFP/11G/B1490V/SM/LC, HW Rel 1.01", partNumber: "1061701876", sap: "1472017", price: 0.00 },
    "(1061701875) XFP/11GU/B1550V/SM/LC": { category: "Optic", description: "11G XFP IF, Single-Fiber Bidirectional, 1550 nm Tx / 1490 nm Rx, Very Long Reach, 9.953 Gbit/s-11.096 Gbit/s, XFP/11G/B1550V/SM/LC, HW Rel 1.01", partNumber: "1061701875", sap: "1472018", price: 0.00 },
    "(1061702000) SFP+/11GU/DCTV/SM/LC": { category: "Optic", description: "Up to 11G SFP+ DWDM IF, Very Long Reach, C-Band Tunable, 96 Wavelengths", partNumber: "1061702000", sap: "1365548", price: 539.50 },
    "(1061701854) SFP+/11G/850I/MM/LC": { category: "Optic", description: "10G/11G SFP+ IF, 850 nm, Intra-Office Reach", partNumber: "1061701854", sap: "1393776", price: 25.15 },
    "(1061701850) SFP+/11GU/1310S/SM/LC": { category: "Optic", description: "10G/11G SFP+ IF, 1310 nm, Short Reach", partNumber: "1061701850", sap: "1393802", price: 13.96 },
    "(1061702195) SFP+/11GU/C1550L/SM/LC": { category: "Optic", description: "Up to 11G SFP+ CWDM IF, Long Reach, CH #C1550", partNumber: "1061702195", sap: "1370618", price: 145.30 },
    "(1061702097) SFP+/11GU/B1490V/SM/LC": { category: "Optic", description: "11G SFP+ IF, Single-Fiber Bidirectional, 1490 nm Tx / 1550 nm Rx, Very Long Reach, 9.953 Gbit/s-11.096 Gbit/s, SFP+/11G/B1490V/SM/LC, HW Rel 1.01", partNumber: "1061702097", sap: "1472019", price: 640.69 },
    "(1061702098) SFP+/11GU/B1550V/SM/LC": { category: "Optic", description: "11G SFP+ IF, Single-Fiber Bidirectional, 1550 nm Tx / 1490 nm Rx, Very Long Reach, 9.953 Gbit/s-11.096 Gbit/s, SFP+/11G/B1550V/SM/LC, HW Rel 1.01", partNumber: "1061702098", sap: "1472020", price: 640.69 },
    "(1061701871) SFP+CDR/11GU/B1270S/SM/LC": { category: "Optic", description: "Bi-Directional SFP+ for Single Fiber Working, Tx:1270nm / Rx:1330nm, short reach, with clock recovery", partNumber: "1061701871", sap: "1365429", price: 100.01 },
    "(1061701872) SFP+CDR/11GU/B1330S/SM/LC": { category: "Optic", description: "Bi-Directional SFP+ for Single Fiber Working, Tx:1330nm / Rx:1270nm, short reach, with clock recovery", partNumber: "1061701872", sap: "1365454", price: 100.01 },
    "(1061701873) SFP+CDR/11GU/B1270L/SM/LC": { category: "Optic", description: "Bi-Directional SFP+ for Single Fiber Working, Tx:1270nm / Rx:1330nm, long reach, with clock recovery", partNumber: "1061701873", sap: "1365459", price: 117.00 },
    "(1061701874) SFP+CDR/11GU/B1330L/SM/LC": { category: "Optic", description: "Bi-Directional SFP+ for Single Fiber Working, Tx:1330nm / Rx:1270nm, long reach, with clock recovery", partNumber: "1061701874", sap: "1365484", price: 117.00 },
    "(1061700619) CFP/112G/#DCTC/SM/LC": { category: "Optic", description: "112G CFP DWDM IF, DP-QPSK Transmission with Coherent Receiver, for use with 100G Metro/Enterprise and Core Modules, Full C-Band Tunable (96 wavelengths), 50 GHz Locked, required when using FIPS.", partNumber: "1061700619", sap: "1377179", price: 6401.00 },
    "(1061700634) CFP/112G/#DCTCL/SM/LC": { category: "Optic", description: "CFP/112G/#DCTCL/SM/LC 1061700634 ADVA OPTICAL NETWORKING - DO NOT USE WITH FIPS ENCRYPTION", partNumber: "1061700634", sap: "1470584", price: 5600.00 },
    "(1061700635) CFP/112G/#DCTCA/SM/LC": { category: "Optic", description: "CFP/112G/#DCTCA/SM/LC - Lower cost option for 100G - DO NOT USE WITH FIPS ENCRYPTION", partNumber: "1061700635", sap: "1476641", price: 4852.29 },
    "(1061701865) SFP+CDR/10GU/850I/MM/LC": { category: "Optic", description: "8G/10G SFP+ If with CDR, 850 nm, Intra-Office Reach, 8.5 Gbit/s, 10.3125 Gbit/s, and 10.518 Gbit/s", partNumber: "1061701865", sap: "1409279", price: 23.86 },
    "(1061701863) SFP+CDR/11GU/1310S/SM/LC": { category: "Optic", description: "8G/10G SFP+ IF with CDR, 1310 nm, Standard Reach, 8.5 Gbit/s, 9.9533 Gbit/s, 10 Gbit/s, 10.3125 Gbit/s, 10.709 Gbit/s, 11.0491 Gbit/s, 11.0957 Gbit/s, and 11.3176 Gbit/s", partNumber: "1061701863", sap: "1409256", price: 20.66 },
    "(1061702395) SFP+CDR/11GU/C1550L/SM/LC": { category: "Optic", description: "Up to 11G SFP+ CWDM IF with CDR, Long Reach, CH #C1550", partNumber: "1061702395", sap: "1382486", price: 234.47 },
    "(1061701883) SFP+CDR/11GU/C1270S/SM/LC": { category: "Optic", description: "11G SFP+ CWDM IF with CDR, Short Reach, CH #C1270 for Lane 1 of 40GbE LR4 Client", partNumber: "1061701883", sap: "1393714", price: 67.46 },
    "(1061701884) SFP+CDR/11GU/C1290S/SM/LC": { category: "Optic", description: "11G SFP+ CWDM IF with CDR, Short Reach, CH #C1290 for Lane 2 of 40GbE LR4 Client", partNumber: "1061701884", sap: "1393741", price: 67.46 },
    "(1061701885) SFP+CDR/11GU/C1310S/SM/LC": { category: "Optic", description: "11G SFP+ CWDM IF with CDR, Short Reach, CH #C1310 for Lane 3 of 40GbE LR4 Client", partNumber: "1061701885", sap: "1393747", price: 67.46 },
    "(1061701886) SFP+CDR/11GU/C1330S/SM/LC": { category: "Optic", description: "11G SFP+ CWDM IF with CDR, Short Reach, CH #C1330 for Lane 4 of 40GbE LR4 Client", partNumber: "1061701886", sap: "1393774", price: 67.46 },
    "(1061800720-11) QSFP28/112G/LR4/SM/LC": { category: "Optic", description: "112G QSFP28 IF for 100GbE (no FEC) and OTU4, LC Connector, Single Mode, QSFP28-LR4 Format, 4x 28G Lanes on Shared Fibers, CWDM around 1310 nm, 10 km Reach", partNumber: "1061800720-11", sap: "1490045", price: 172.03 },
    "(1061800750) QSFP28/106G/LR/SM/LC": { category: "Optic", description: "106G QSFP28 IF for 100GbE, LC Connector, Single Mode, QSFP28-LR Format, 53 GBd PAM4, 10 km Reach", partNumber: "1061800750", sap: "1490047", price: 367.84 },
    "(1061800724) QSFP28/112G/SR4/MM/MPO": { category: "Optic", description: "112G QSFP28 IF for 100GbE (with IEEE 802.3bj FEC), OTU4 (with GFEC), 25GbE, 40GbE, 16G FC, and 32G FC, MPO Connector, Multi-Mode, QSFP28-SR4 Format, 4x 28G Lanes on Separate Ribbon Fibers, 850 nm, 100 m Reach", partNumber: "1061800724", sap: "1438778", price: 69.40 },
    "(1061800756) QSFP28/103G/CWDM4/SM/LC": { category: "Optic", description: "QSFP28-CWDM4, LC, 4x28G, 2km, CWDM around 1310nm, grey, 100GBE (no FEC)", partNumber: "1061800756", sap: "1438779", price: 132.38 },
    "(1061800600-03) QSFP28/112G/ZR+/SM/LC": { category: "Optic", description: "112G QSFP28 DCO 100ZR+ DWDM Transceiver Based on IEEE 802.3ct 100GBASE-ZR, LC Connector", partNumber: "1061800600-03", sap: "1513702", price: 2162.00 },
    "(1061700655) CFP/112G/LR4/SM/LC": { category: "Optic", description: "112G CFP IF for 100GbE and OTU4, 100G LR4 Format, 4x 1310nm, 10 km Reach", partNumber: "1061700655", sap: "1391566", price: 1076.29 },
    "(1061700656) CFP/112G/SR10/MM/MPO": { category: "Optic", description: "112G CFP INTERFACE FOR 100GBE 100G SR10 FORMAT 10X 850NM LANES 300 METER REACH", partNumber: "1061700656", sap: "1365519", price: 4757.00 },
    "(0061705844) SFP/2G1/850I/MM/LC": { category: "Optic", description: "SFP client I/F for 850nm, intra office reach, 100 Mbit/s-2.125 Gbit/s", partNumber: "0061705844", sap: "1426912", price: 18.91 },
    "(0061705805) SFP/2G5U/1310S/SM/LC": { category: "Optic", description: "SFP client I/F for 1310nm, standard reach, 100 Mbit/s-2.666 Gbit/s", partNumber: "0061705805", sap: "1426885", price: 17.20 },
    "(0061704495) SFP/2G5U/C1550V/SM/LC": { category: "Optic", description: "Up to 2.7G SFP CWDM IF, Very Long Reach, CH #C1550", partNumber: "0061704495", sap: "1429537", price: 49.62 },
    "(1061705876) SFP/GBE/B1310S/SM/LC": { category: "Optic", description: "SFP IF, Single-Fiber Bidirectional, 1310 nm Tx / 1490 nm Rx, 10km Reach, 1.25G Gigabit Ethernet only, SFP/GBE/B1310S/SM/LC", partNumber: "1061705876", sap: "1365391", price: 43.40 },
    "(1061705877) SFP/GBE/B1490S/SM/LC": { category: "Optic", description: "SFP IF, Single-Fiber Bidirectional, 1490 nm Tx / 1310 nm Rx, 10km Reach, 1.25G Gigabit Ethernet only, SFP/GBE/B1490S/SM/LC", partNumber: "1061705877", sap: "1365396", price: 63.21 },
    "(1061705874) SFP/GBE/B1310L/SM/LC": { category: "Optic", description: "SFP IF, Single-Fiber Bidirectional, 1310 nm Tx / 1490 nm Rx, 40km Reach, 1.25G Gigabit Ethernet only, SFP/GBE/B1310L/SM/LC", partNumber: "1061705874", sap: "1365421", price: 77.36 },
    "(1061705875) SFP/GBE/B1490L/SM/LC": { category: "Optic", description: "SFP IF, Single-Fiber Bidirectional, 1490 nm Tx / 1310 nm Rx, 40km Reach, 1.25G Gigabit Ethernet only, SFP/GBE/B1490L/SM/LC", partNumber: "1061705875", sap: "1365424", price: 84.44 },
    "(1061700631) CFP2/224G/#DCTC/SM/LC": { category: "Optic", description: "CFP2/224G/#DCTC/SM/LC", partNumber: "1061700631", sap: "1472021", price: 7696.00 },
    "(1061700645-01) CFP2/224G/#DCTC2/SM/LC": { category: "Optic", description: "112G/224G CFP2-DCO DWDM Transceiver, High-Performance, QAM Transmission with Coherent Receiver, LC Connector", partNumber: "1061700645-01", sap: "1601198", price: 5350.15 },
    "(1061700633) CFP2/224G/#DCTCB/SM/LC": { category: "Optic", description: "CFP2/224G/#DCTCB/SM/LC - lower cost option for 200G", partNumber: "1061700633", sap: "1476640", price: 5030.90 },
    "(1061800780-11) QSFP10/11G/4LR/SM/MPO": { category: "Optic", description: "4x 10G QSFP10 IF for 4x 10GbE/OTU2, MPO12 Connector, Single Mode, QSFP10-4LR Format, 4x 10G Services via MPO Breakout, 1310 nm, 10 km Reach", partNumber: "1061800780-11", sap: "1472016", price: 164.93 },
    "(1061706193) SFP/FE/C1510V/SM/LC": { category: "Optic", description: "SFP client I/F for 1510nm, very long reach, 125Mbit/s only, for use with OSCM-PN and OSFM+#1510", partNumber: "1061706193", sap: "1426464", price: 24.15 }
};

// GIGE tunable optics with actual SAP and part numbers from Excel reference
const gigeOpticData = {
    "SFP/2G5U/D1530.33U/SM/LC#D02": { partNumber: "0061704502", sap: "1428685" },
    "SFP/2G5U/D1531.12U/SM/LC#D03": { partNumber: "0061704503", sap: "1428711" },
    "SFP/2G5U/D1531.90U/SM/LC#D04": { partNumber: "0061704504", sap: "1428737" },
    "SFP/2G5U/D1532.68U/SM/LC#DC1": { partNumber: "0061704565", sap: "1428764" },
    "SFP/2G5U/D1533.47U/SM/LC#D05": { partNumber: "0061704505", sap: "1428790" },
    "SFP/2G5U/D1534.25U/SM/LC#D06": { partNumber: "0061704506", sap: "1428807" },
    "SFP/2G5U/D1535.04U/SM/LC#D07": { partNumber: "0061704507", sap: "1428832" },
    "SFP/2G5U/D1535.82U/SM/LC#D08": { partNumber: "0061704508", sap: "1428859" },
    "SFP/2G5U/D1536.61U/SM/LC#DC2": { partNumber: "0061704566", sap: "1428876" },
    "SFP/2G5U/D1537.40U/SM/LC#D09": { partNumber: "0061704509", sap: "1425902" },
    "SFP/2G5U/D1538.19U/SM/LC#D10": { partNumber: "0061704510", sap: "1432626" },
    "SFP/2G5U/D1538.98U/SM/LC#D11": { partNumber: "0061704511", sap: "1428894" },
    "SFP/2G5U/D1539.77U/SM/LC#D12": { partNumber: "0061704512", sap: "1428917" },
    "SFP/2G5U/D1540.56U/SM/LC#DC3": { partNumber: "0061704567", sap: "1428941" },
    "SFP/2G5U/D1541.35U/SM/LC#D13": { partNumber: "0061704513", sap: "1428965" },
    "SFP/2G5U/D1542.14U/SM/LC#D14": { partNumber: "0061704514", sap: "1428984" },
    "SFP/2G5U/D1542.94U/SM/LC#D15": { partNumber: "0061704515", sap: "1429005" },
    "SFP/2G5U/D1543.73U/SM/LC#D16": { partNumber: "0061704516", sap: "1429032" },
    "SFP/2G5U/D1544.53U/SM/LC#DC4": { partNumber: "0061704568", sap: "1429060" },
    "SFP/2G5U/D1545.32U/SM/LC#DC9": { partNumber: "0061704581", sap: "1429076" },
    "SFP/2G5U/D1546.12U/SM/LC#DC5": { partNumber: "0061704569", sap: "1429103" },
    "SFP/2G5U/D1546.92U/SM/LC#D17": { partNumber: "0061704517", sap: "1429118" },
    "SFP/2G5U/D1547.72U/SM/LC#D18": { partNumber: "0061704518", sap: "1429142" },
    "SFP/2G5U/D1548.51U/SM/LC#D19": { partNumber: "0061704519", sap: "1429166" },
    "SFP/2G5U/D1549.32U/SM/LC#D20": { partNumber: "0061704520", sap: "1429191" },
    "SFP/2G5U/D1550.12U/SM/LC#DC6": { partNumber: "0061704570", sap: "1429205" },
    "SFP/2G5U/D1550.92U/SM/LC#D21": { partNumber: "0061704521", sap: "1429219" },
    "SFP/2G5U/D1551.72U/SM/LC#D22": { partNumber: "0061704522", sap: "1429245" },
    "SFP/2G5U/D1552.52U/SM/LC#D23": { partNumber: "0061704523", sap: "1429273" },
    "SFP/2G5U/D1553.33U/SM/LC#D24": { partNumber: "0061704524", sap: "1429298" },
    "SFP/2G5U/D1554.13U/SM/LC#DC7": { partNumber: "0061704571", sap: "1429324" },
    "SFP/2G5U/D1554.94U/SM/LC#D25": { partNumber: "0061704525", sap: "1429348" },
    "SFP/2G5U/D1555.75U/SM/LC#D26": { partNumber: "0061704526", sap: "1429362" },
    "SFP/2G5U/D1556.56U/SM/LC#D27": { partNumber: "0061704527", sap: "1429377" },
    "SFP/2G5U/D1557.36U/SM/LC#D28": { partNumber: "0061704528", sap: "1429401" },
    "SFP/2G5U/D1558.17U/SM/LC#DC8": { partNumber: "0061704572", sap: "1429419" },
    "SFP/2G5U/D1558.98U/SM/LC#D29": { partNumber: "0061704529", sap: "1429455" },
    "SFP/2G5U/D1559.79U/SM/LC#D30": { partNumber: "0061704530", sap: "1429467" },
    "SFP/2G5U/D1560.61U/SM/LC#D31": { partNumber: "0061704531", sap: "1429478" },
    "SFP/2G5U/D1561.42U/SM/LC#D32": { partNumber: "0061704532", sap: "1429513" }
};

// Add GIGE tunable optics to bomDatabase with actual data
gigeNetworkOptics.forEach(opticName => {
    if (!bomDatabase[opticName]) {
        const data = gigeOpticData[opticName] || { partNumber: "TBD", sap: "TBD" };
        bomDatabase[opticName] = {
            category: "Optic",
            description: "SFP DWDM Tunable, C-Band, up to 2.7G",
            partNumber: data.partNumber,
            sap: data.sap,
            price: 320.00
        };
    }
});

// --- SHARED HELPERS & VALIDATION ---

export const TCE_100G_CARDS = [
    "10TCE-PCN-16GU+100G",
    "10TCE-PCN-16GU+AES100G-F"
];

export function is10TCECard(cardType) {
    return TCE_100G_CARDS.includes(cardType);
}

export const TCE_40G_LR4_LANE_OPTICS = [
    "(1061701883) SFP+CDR/11GU/C1270S/SM/LC",
    "(1061701884) SFP+CDR/11GU/C1290S/SM/LC",
    "(1061701885) SFP+CDR/11GU/C1310S/SM/LC",
    "(1061701886) SFP+CDR/11GU/C1330S/SM/LC"
];

export function isBidiOptic(opticName) {
    return /\/B\d{4}[A-Z]?\//.test(opticName || '');
}

export const bidiPairMap = {
    "(1061701871) SFP+CDR/11GU/B1270S/SM/LC": "(1061701872) SFP+CDR/11GU/B1330S/SM/LC",
    "(1061701872) SFP+CDR/11GU/B1330S/SM/LC": "(1061701871) SFP+CDR/11GU/B1270S/SM/LC",
    "(1061701873) SFP+CDR/11GU/B1270L/SM/LC": "(1061701874) SFP+CDR/11GU/B1330L/SM/LC",
    "(1061701874) SFP+CDR/11GU/B1330L/SM/LC": "(1061701873) SFP+CDR/11GU/B1270L/SM/LC",
    "(1061702097) SFP+/11GU/B1490V/SM/LC": "(1061702098) SFP+/11GU/B1550V/SM/LC",
    "(1061702098) SFP+/11GU/B1550V/SM/LC": "(1061702097) SFP+/11GU/B1490V/SM/LC",
    "(1061701895) XFP/11G/B1270S/SM/LC/TIN": "(1061701896) XFP/11G/B1330S/SM/LC/TIN",
    "(1061701896) XFP/11G/B1330S/SM/LC/TIN": "(1061701895) XFP/11G/B1270S/SM/LC/TIN",
    "(1061701893) XFP/11G/B1270L/SM/LC/TIN": "(1061701894) XFP/11G/B1330L/SM/LC/TIN",
    "(1061701894) XFP/11G/B1330L/SM/LC/TIN": "(1061701893) XFP/11G/B1270L/SM/LC/TIN",
    "(1061701876) XFP/11GU/B1490V/SM/LC": "(1061701875) XFP/11GU/B1550V/SM/LC",
    "(1061701875) XFP/11GU/B1550V/SM/LC": "(1061701876) XFP/11GU/B1490V/SM/LC",
    "(1061705876) SFP/GBE/B1310S/SM/LC": "(1061705877) SFP/GBE/B1490S/SM/LC",
    "(1061705877) SFP/GBE/B1490S/SM/LC": "(1061705876) SFP/GBE/B1310S/SM/LC",
    "(1061705874) SFP/GBE/B1310L/SM/LC": "(1061705875) SFP/GBE/B1490L/SM/LC",
    "(1061705875) SFP/GBE/B1490L/SM/LC": "(1061705874) SFP/GBE/B1310L/SM/LC"
};

export function flipBidiOptic(opticName) {
    return bidiPairMap[opticName] || opticName;
}

export const legacyOpticKeyMap = {
    "(1061701865-02) SFP+CDR/10GU/850I/MM/LC": "(1061701865) SFP+CDR/10GU/850I/MM/LC",
    "(1061800720) QSFP28/112G/LR4/SM/LC": "(1061800720-11) QSFP28/112G/LR4/SM/LC",
    "(1061700655-02) CFP/112G/LR4/SM/LC": "(1061700655) CFP/112G/LR4/SM/LC",
    "(1061800780) QSFP10/11G/4LR/SM/MPO": "(1061800780-11) QSFP10/11G/4LR/SM/MPO"
};

export function normalizeOpticKey(key) {
    if (!key) return '';
    return legacyOpticKeyMap[key] || key;
}

export function normalizeOpticAbbrev(name) {
    if (!name) return '';
    return String(name)
        .replace(/^\([^)]+\)\s*/, '')
        .replace(/SFP PLUS\//gi, 'SFP+/')
        .trim()
        .toUpperCase();
}

export function normalizeTceClientOptics(slotData) {
    if (Array.isArray(slotData?.tceClientOptics)) {
        return Array.from({ length: 10 }, (_, idx) => {
            const val = slotData.tceClientOptics[idx];
            return val ? normalizeOpticKey(val) : '';
        });
    }
    const result = new Array(10).fill('');
    const legacyOptic = slotData?.clientOptic ? normalizeOpticKey(slotData.clientOptic) : '';
    const parsedQty = parseInt(slotData?.numClientOptics ?? 0, 10);
    const qty = Number.isNaN(parsedQty) ? 0 : Math.max(0, Math.min(10, parsedQty));
    if (legacyOptic && qty > 0) {
        for (let i = 0; i < qty; i++) {
            result[i] = legacyOptic;
        }
    }
    return result;
}

function normalizeSlotConfig(slotData) {
    if (!slotData || typeof slotData !== 'object') return slotData;
    const nextSlot = { ...slotData };

    if (Array.isArray(nextSlot.optics)) {
        nextSlot.optics = nextSlot.optics.map(port => {
            if (!port || typeof port !== 'object') return port;
            const nextPort = { ...port };
            if (nextPort.networkOptic) nextPort.networkOptic = normalizeOpticKey(nextPort.networkOptic);
            if (nextPort.clientOptic) nextPort.clientOptic = normalizeOpticKey(nextPort.clientOptic);
            return nextPort;
        });
    }

    if (Array.isArray(nextSlot.hdClientOptics)) {
        nextSlot.hdClientOptics = nextSlot.hdClientOptics.map(opt => (opt ? normalizeOpticKey(opt) : ''));
    }

    if (is10TCECard(nextSlot.cardType) || Array.isArray(nextSlot.tceClientOptics)) {
        nextSlot.tceClientOptics = normalizeTceClientOptics(nextSlot);
        if (is10TCECard(nextSlot.cardType)) {
            delete nextSlot.clientOptic;
            delete nextSlot.numClientOptics;
        }
    } else if (nextSlot.clientOptic) {
        nextSlot.clientOptic = normalizeOpticKey(nextSlot.clientOptic);
    }

    return nextSlot;
}

export function normalizeLoadedConfig(config) {
    if (!config || typeof config !== 'object') return config;

    // Allow passing a standalone slot object as well as a full saved config object
    if (!config.locations && config.cardType) {
        return normalizeSlotConfig(config);
    }

    const cloned = { ...config };
    if (config.locations && typeof config.locations === 'object') {
        const nextLocations = {};
        Object.entries(config.locations).forEach(([locId, locData]) => {
            if (!locData || typeof locData !== 'object') {
                nextLocations[locId] = locData;
                return;
            }
            const nextLoc = {
                ...locData,
                oscEnabled: Boolean(locData.oscEnabled),
                oscPaths: locData.oscPaths === 2 ? 2 : 1
            };
            if (locData.shelves && typeof locData.shelves === 'object') {
                const nextShelves = {};
                Object.entries(locData.shelves).forEach(([shelfId, shelfData]) => {
                    if (!shelfData || typeof shelfData !== 'object') {
                        nextShelves[shelfId] = shelfData;
                        return;
                    }
                    const nextShelf = { ...shelfData };
                    const buildSpec = SHELF_BUILD_SPECS[nextShelf.size];
                    if (nextShelf.isNewShelf && buildSpec) {
                        nextShelf.powerChoice = nextShelf.powerChoice || buildSpec.defaultPower;
                        if (buildSpec.family === 'F7') {
                            nextShelf.role = nextShelf.role === 'expansion' ? 'expansion' : 'master';
                            nextShelf.includeExpansionLink = nextShelf.includeExpansionLink !== false;
                        } else if (buildSpec.family === 'F8') {
                            nextShelf.r7MasterStatus = nextShelf.r7MasterStatus === 'none' ? 'none' : 'existing';
                            nextShelf.isAdditionalSh12 = Boolean(nextShelf.isAdditionalSh12);
                            nextShelf.includeRtu = Boolean(nextShelf.includeRtu);
                        }
                    }
                    if (shelfData.slots && typeof shelfData.slots === 'object') {
                        const nextSlots = {};
                        Object.entries(shelfData.slots).forEach(([slotId, slotData]) => {
                            nextSlots[slotId] = normalizeSlotConfig(slotData);
                        });
                        nextShelf.slots = nextSlots;
                    }
                    nextShelves[shelfId] = nextShelf;
                });
                nextLoc.shelves = nextShelves;
            }
            nextLocations[locId] = nextLoc;
        });
        cloned.locations = nextLocations;
    }

    return cloned;
}

export function validateCardForSlot(cardKey, shelfSize, slotId, slotsData = {}, db = bomDatabase) {
    if (!cardKey) {
        return { valid: false, reason: 'No card selected' };
    }
    if (!db || !db[cardKey]) {
        return { valid: false, reason: 'Card not found in BOM database' };
    }
    const shelfDef = shelfDefinitions[shelfSize];
    if (!shelfDef) {
        return { valid: false, reason: `Unknown shelf size ${shelfSize}` };
    }
    if (shelfDef.disallowedCards?.includes(cardKey)) {
        return { valid: false, reason: `Not supported in ${shelfSize} shelf` };
    }
    if (shelfDef.allowedCards && !shelfDef.allowedCards.includes(cardKey)) {
        return { valid: false, reason: `Not supported in ${shelfSize} shelf` };
    }
    if (shelfDef.cardAllowedSlots?.[cardKey] && !shelfDef.cardAllowedSlots[cardKey].includes(slotId)) {
        return {
            valid: false,
            reason: `In ${shelfSize}, allowed only in slots ${shelfDef.cardAllowedSlots[cardKey].join(', ')}`
        };
    }
    if (twoSlotCards.includes(cardKey)) {
        const nextSlotId = shelfDef.getPeerSlot ? shelfDef.getPeerSlot(slotId) : null;
        if (!nextSlotId || !shelfDef.slots.includes(nextSlotId)) {
            return { valid: false, reason: 'Needs 2 adjacent free slots' };
        }
        const neighbor = slotsData?.[nextSlotId];
        if (neighbor && neighbor.cardType && neighbor.cardType !== `(Occupied by Slot ${slotId})`) {
            return { valid: false, reason: 'Needs 2 adjacent free slots' };
        }
    }
    return { valid: true, reason: null };
}

