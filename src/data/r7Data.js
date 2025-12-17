export const twoSlotCards = [
    "16TCC-PCN-4GUS+10G",
    "10TCE-PCN-16GU+100G",
    "WCC-PCN-100G",
    "WCC-PCN-100GB",
    "WCC-PCN-AES100GB-F"
];

export const powerDraw = {
    "2TWCC-PCN-2G7U": "30W",
    "16TCC-PCN-4GUS+10G": "90W",
    "2WCC-PCN-10G": "45W",
    "4WCC-PCN-10G": "55W",
    "10TCE-PCN-16GU+100G": "100W",
    "WCC-PCN-100G": "100W",
    "WCC-PCN-100GB": "90W",
    "MA-B5LT": "118W"
};

export const cardNotes = {
    "4WCC-PCN-10G": "In 7HU shelf, use slots 3-4, 9-11, 16-18",
    "2TWCC-PCN-2G7U": "if MUXW is selected, install the network optic in NW",
    "MA-B5LT": "Please refer to documentation for optic slotting guidelines"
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
    "WCC-PCN-100G": ["T2803/100GIG/NETWORK/FUNCTIONAL CHANNEL/ADVA R7 100GIG FC/MOVAZ/ADVA"],
    "WCC-PCN-100GB": ["T2803/100GIG/NETWORK/FUNCTIONAL CHANNEL/ADVA R7 100GIG FC/MOVAZ/ADVA"],
    "WCC-PCN-AES100GB-F": ["T2803/100GIG/NETWORK/FUNCTIONAL CHANNEL/ADVA R7 100GIG FC/MOVAZ/ADVA"],
    "MA-B5LT": ["OTU4-100G: T5044/OTU4/NETWORK/FUNCTIONAL CHANNEL/ODU4/MOVAZ/ADVA", "40GIG: T3147/40GIG/NETWORK/FUNCTIONAL CHANNEL//MOVAZ/ADVA", "OTU2-10G: T5045/OTU2/NETWORK/FUNCTIONAL CHANNEL/ODU2/MOVAZ/ADVA"]
};

export const networkOpticOptions = {
    "2TWCC-PCN-2G7U": [], // Special: gigeNetworkOptics
    "16TCC-PCN-4GUS+10G": ["(1061702000) SFP+/11GU/DCTV/SM/LC"],
    "2WCC-PCN-10G": ["(1061701400) XFP/11G/DCTV/SM/LC"],
    "4WCC-PCN-10G": ["(1061702000) SFP+/11GU/DCTV/SM/LC"],
    "10TCE-PCN-16GU+100G": ["(1061700619) CFP/112G/#DCTC/SM/LC", "(1061700634) CFP/112G/#DCTCL/SM/LC", "(1061700635) CFP/112G/#DCTCA/SM/LC"],
    "WCC-PCN-100G": ["(1061700619) CFP/112G/#DCTC/SM/LC", "(1061700634) CFP/112G/#DCTCL/SM/LC", "(1061700635) CFP/112G/#DCTCA/SM/LC"],
    "WCC-PCN-100GB": ["(1061700619) CFP/112G/#DCTC/SM/LC", "(1061700634) CFP/112G/#DCTCL/SM/LC", "(1061700635) CFP/112G/#DCTCA/SM/LC"],
    "9TCE-PCN-10GU+AES10G-F": ["(1061702000) SFP+/11GU/DCTV/SM/LC"],
    "WCC-PCN-AES100GB-F": ["(1061700619) CFP/112G/#DCTC/SM/LC", "(1061700634) CFP/112G/#DCTCL/SM/LC", "(1061700635) CFP/112G/#DCTCA/SM/LC"],
    "MA-B5LT": ["(1061700631) CFP2/224G/#DCTC/SM/LC", "(1061700633) CFP2/224G/#DCTCB/SM/LC"]
};

export const clientOpticOptions = {
    "2TWCC-PCN-2G7U": ["(0061705844) SFP/2G1/850I/MM/LC", "(0061705805) SFP/2G5U/1310S/SM/LC", "(0061704495) SFP/2G5U/C1550V/SM/LC"],
    "16TCC-PCN-4GUS+10G": ["(0061705844) SFP/2G1/850I/MM/LC", "(0061705805) SFP/2G5U/1310S/SM/LC", "(0061704495) SFP/2G5U/C1550V/SM/LC"],
    "2WCC-PCN-10G": ["(0061701825) XFP/10G/850I/MM/LC", "(0061701811) XFP/11G/1310S/SM/LC", "(0061701812) XFP/11G/1550L/SM/LC"],
    "4WCC-PCN-10G": ["(1061701854) SFP+/11G/850I/MM/LC", "(1061701850) SFP+/11GU/1310S/SM/LC", "(1061702195) SFP+/11GU/C1550L/SM/LC"],
    "10TCE-PCN-16GU+100G": ["(1061701865-02) SFP+CDR/10GU/850I/MM/LC", "(1061701863) SFP+CDR/11GU/1310S/SM/LC", "(1061702395) SFP+CDR/11GU/C1550L/SM/LC"],
    "WCC-PCN-100G": ["(1061700655-02) CFP/112G/LR4/SM/LC", "(1061700656) CFP/112G/SR10/MM/MPO"],
    "WCC-PCN-100GB": ["(1061800720) QSFP28/112G/LR4/SM/LC", "(1061800724) QSFP28/112G/SR4/MM/MPO", "(1061800756) QSFP28/103G/CWDM4/SM/LC"],
    "9TCE-PCN-10GU+AES10G-F": ["(1061701854) SFP+/11G/850I/MM/LC", "(1061701850) SFP+/11GU/1310S/SM/LC"],
    "WCC-PCN-AES100GB-F": ["(1061800720) QSFP28/112G/LR4/SM/LC", "(1061800724) QSFP28/112G/SR4/MM/MPO", "(1061800756) QSFP28/103G/CWDM4/SM/LC"],
    "MA-B5LT": ["(1061800720) QSFP28/112G/LR4/SM/LC", "(1061800724) QSFP28/112G/SR4/MM/MPO", "(1061800756) QSFP28/103G/CWDM4/SM/LC", "(1061800780) QSFP10/11G/4LR/SM/MPO"]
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
    ]
};

export const shelfDefinitions = {
    "1HU": {
        disallowedCards: ["MA-B5LT"],
        slots: ["1", "2"],
        getPeerSlot: (slotId) => (slotId === '1' ? '2' : '1'),
    },
    "7HU": {
        disallowedCards: [
            "10TCE-PCN-16GU+100G", "WCC-PCN-100G", "WCC-PCN-100GB", "MA-B5LT", "WCC-PCN-AES100GB-F"
        ],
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
        disallowedCards: [
            "2TWCC-PCN-2G7U", "16TCC-PCN-4GUS+10G", "2WCC-PCN-10G", "4WCC-PCN-10G",
            "10TCE-PCN-16GU+100G", "WCC-PCN-100G", "WCC-PCN-100GB",
            "9TCE-PCN-10GU+AES10G-F", "WCC-PCN-AES100GB-F"
        ],
        slots: ["1", "2", "3", "4"],
        getPeerSlot: (slotId) => {
            const num = parseInt(slotId);
            if (num >= 4) return null;
            return (num + 1).toString();
        },
    },
    "12HU": {
        // Only allows MA-B5LT card - disallow everything else
        disallowedCards: [
            "2TWCC-PCN-2G7U", "16TCC-PCN-4GUS+10G", "2WCC-PCN-10G", "4WCC-PCN-10G",
            "10TCE-PCN-16GU+100G", "WCC-PCN-100G", "WCC-PCN-100GB",
            "9TCE-PCN-10GU+AES10G-F", "WCC-PCN-AES100GB-F"
        ],
        slots: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20"],
        getPeerSlot: (slotId) => null, // No 2-slot cards in 12HU
    }
};

export const bomDatabase = {
    "2TWCC-PCN-2G7U": { category: "Card", description: "2-Port 2.7G Core Module, Dual Terminal XPDR or 2-Port MuxPDR, SFP client and network Ifs", partNumber: "1063702200", sap: "1426642", price: 724.00 },
    "16TCC-PCN-4GUS+10G": { category: "Card", description: "16-Port GigE, 10G Metro Core ADM Module with GFP Mapping, for GigE services, with 16x SFP client IFs and 2x SFP+ network IFs, 16TCC-PCN-4GUS+10G", partNumber: "1063701044", sap: "1439313", price: 1961.97 },
    "2WCC-PCN-10G": { category: "Card", description: "10G Channel Card Core Type with 2 pluggable network and 2 pluggable client interfaces", partNumber: "1063701000-01", sap: "1426657", price: 500.00 },
    "4WCC-PCN-10G": { category: "Card", description: "4-Terminal Core XPDR with 4x SFP+ client IFs and 4x SFP+ network Ifs", partNumber: "1063701002", sap: "1365489", price: 1511.03 },
    "10TCE-PCN-16GU+100G": { category: "Card", description: "10-Port 16G, 100G Universal Enterprise Muxponder with EFEC, 4x 28G Inverse Mux, CFP Pluggable Network IF and SFP+ w/ CDR Pluggable Client IFs (Not Included)", partNumber: "1063700071", sap: "1393651", price: 1933.49 },
    "WCC-PCN-100G": { category: "Card", description: "100G Core Transponder, CFP Pluggable Network IF and Client IF (Not Included)", partNumber: "1063700021", sap: "1365514", price: 2570.00 },
    "WCC-PCN-100GB": { category: "Card", description: "WCC-PCN-100GB 1063700023 ADVA OPTICAL NETWORKING", partNumber: "1063700023", sap: "1470524", price: 1509.08 },
    "MA-B5LT": { category: "Card", description: "OpenFabric+ 100G/200G Muxponder MA-B5LT", partNumber: "1063802162", sap: "1472015", price: 3260.77 },
    "9TCE-PCN-10GU+AES10G-F": { category: "Card", description: "10G TDM Card Enterprise Type with AES256 encryption, FIPS compliant, 1-2 pluggable network and 9-8 client IF", partNumber: "1063707672", sap: "1439286", price: 3692.85 },
    "WCC-PCN-AES100GB-F": { category: "Card", description: "100G Channel Card Core Type with AES256 encryption, FIPS compliant, pluggable client and network interface", partNumber: "1063700027", sap: "1439324", price: 5966.60 },

    "(1061701400) XFP/11G/DCTV/SM/LC": { category: "Optic", description: "Up to 11G XFP DWDM IF, Very Long Reach, C-Band Tunable, 81 Wavelengths", partNumber: "1061701400", sap: "1415603", price: 721.00 },
    "(0061701825) XFP/10G/850I/MM/LC": { category: "Optic", description: "10G XFP I/F for 850nm, intra office reach, 9.953 Gbit/s-10.709 Gbit/s", partNumber: "0061701825", sap: "1425763", price: 44.82 },
    "(0061701811) XFP/11G/1310S/SM/LC": { category: "Optic", description: "11G XFP I/F for 1310nm, standard reach, 9.953 Gbit/s-11.400 Gbit/s", partNumber: "0061701811", sap: "1426745", price: 29.43 },
    "(0061701812) XFP/11G/1550L/SM/LC": { category: "Optic", description: "11G XFP I/F for 1550nm, long reach, 9.953 Gbit/s-11.400 Gbit/s", partNumber: "0061701812", sap: "1426770", price: 181.74 },
    "(1061702000) SFP+/11GU/DCTV/SM/LC": { category: "Optic", description: "Up to 11G SFP+ DWDM IF, Very Long Reach, C-Band Tunable, 96 Wavelengths", partNumber: "1061702000", sap: "1365548", price: 586.42 },
    "(1061701854) SFP+/11G/850I/MM/LC": { category: "Optic", description: "10G/11G SFP+ IF, 850 nm, Intra-Office Reach", partNumber: "1061701854", sap: "1393776", price: 27.34 },
    "(1061701850) SFP+/11GU/1310S/SM/LC": { category: "Optic", description: "10G/11G SFP+ IF, 1310 nm, Short Reach", partNumber: "1061701850", sap: "1393802", price: 15.17 },
    "(1061702195) SFP+/11GU/C1550L/SM/LC": { category: "Optic", description: "Up to 11G SFP+ CWDM IF, Long Reach, CH #C1550", partNumber: "1061702195", sap: "1370618", price: 157.94 },
    "(1061700619) CFP/112G/#DCTC/SM/LC": { category: "Optic", description: "112G CFP DWDM IF, DP-QPSK Transmission with Coherent Receiver, for use with 100G Metro/Enterprise and Core Modules, Full C-Band Tunable (96 wavelengths), 50 GHz Locked, required when using FIPS.", partNumber: "1061700619", sap: "1377179", price: 6657.00 },
    "(1061700634) CFP/112G/#DCTCL/SM/LC": { category: "Optic", description: "CFP/112G/#DCTCL/SM/LC 1061700634 ADVA OPTICAL NETWORKING - DO NOT USE WITH FIPS ENCRYPTION", partNumber: "1061700634", sap: "1470584", price: 5824.00 },
    "(1061700635) CFP/112G/#DCTCA/SM/LC": { category: "Optic", description: "CFP/112G/#DCTCA/SM/LC - Lower cost option for 100G - DO NOT USE WITH FIPS ENCRYPTION", partNumber: "1061700635", sap: "1476641", price: 5274.23 },
    "(1061701865-02) SFP+CDR/10GU/850I/MM/LC": { category: "Optic", description: "8G/10G SFP+ If with CDR, 850 nm, Intra-Office Reach, 8.5 Gbit/s, 10.3125 Gbit/s, and 10.518 Gbit/s", partNumber: "1061701865", sap: "1409279", price: 25.94 },
    "(1061701863) SFP+CDR/11GU/1310S/SM/LC": { category: "Optic", description: "8G/10G SFP+ IF with CDR, 1310 nm, Standard Reach, 8.5 Gbit/s, 9.9533 Gbit/s, 10 Gbit/s, 10.3125 Gbit/s, 10.709 Gbit/s, 11.0491 Gbit/s, 11.0957 Gbit/s, and 11.3176 Gbit/s", partNumber: "1061701863", sap: "1409256", price: 22.46 },
    "(1061702395) SFP+CDR/11GU/C1550L/SM/LC": { category: "Optic", description: "Up to 11G SFP+ CWDM IF with CDR, Long Reach, CH #C1550", partNumber: "1061702395", sap: "1382486", price: 254.86 },
    "(1061800720) QSFP28/112G/LR4/SM/LC": { category: "Optic", description: "112G QSFP28 IF for 100GbE (no FEC) and OTU4, LC Connector, Single Mode, QSFP28-LR4 Format, 4x 28G Lanes on Shared Fibers, CWDM around 1310 nm, 10 km Reach", partNumber: "1061800720", sap: "1490045", price: 186.98 },
    "(1061800724) QSFP28/112G/SR4/MM/MPO": { category: "Optic", description: "112G QSFP28 IF for 100GbE (with IEEE 802.3bj FEC), OTU4 (with GFEC), 25GbE, 40GbE, 16G FC, and 32G FC, MPO Connector, Multi-Mode, QSFP28-SR4 Format, 4x 28G Lanes on Separate Ribbon Fibers, 850 nm, 100 m Reach", partNumber: "1061800724", sap: "1438778", price: 75.43 },
    "(1061800756) QSFP28/103G/CWDM4/SM/LC": { category: "Optic", description: "QSFP28-CWDM4, LC, 4x28G, 2km, CWDM around 1310nm, grey, 100GBE (no FEC)", partNumber: "1061800756", sap: "1438779", price: 143.89 },
    "(1061700655-02) CFP/112G/LR4/SM/LC": { category: "Optic", description: "112G CFP IF for 100GbE and OTU4, 100G LR4 Format, 4x 1310nm, 10 km Reach", partNumber: "1061700655", sap: "1391566", price: 1169.88 },
    "(1061700656) CFP/112G/SR10/MM/MPO": { category: "Optic", description: "112G CFP INTERFACE FOR 100GBE 100G SR10 FORMAT 10X 850NM LANES 300 METER REACH", partNumber: "1061700656", sap: "1365519", price: 4757.00 },
    "(0061705844) SFP/2G1/850I/MM/LC": { category: "Optic", description: "SFP client I/F for 850nm, intra office reach, 100 Mbit/s-2.125 Gbit/s", partNumber: "0061705844", sap: "1426912", price: 20.55 },
    "(0061705805) SFP/2G5U/1310S/SM/LC": { category: "Optic", description: "SFP client I/F for 1310nm, standard reach, 100 Mbit/s-2.666 Gbit/s", partNumber: "0061705805", sap: "1426885", price: 18.69 },
    "(0061704495) SFP/2G5U/C1550V/SM/LC": { category: "Optic", description: "Up to 2.7G SFP CWDM IF, Very Long Reach, CH #C1550", partNumber: "0061704495", sap: "1429537", price: 53.94 },
    "(1061700631) CFP2/224G/#DCTC/SM/LC": { category: "Optic", description: "CFP2/224G/#DCTC/SM/LC", partNumber: "1061700631", sap: "1472021", price: 7696.00 },
    "(1061700633) CFP2/224G/#DCTCB/SM/LC": { category: "Optic", description: "CFP2/224G/#DCTCB/SM/LC - lower cost option for 200G", partNumber: "1061700633", sap: "1476640", price: 5468.37 },
    "(1061800780) QSFP10/11G/4LR/SM/MPO": { category: "Optic", description: "4x 10G QSFP10 IF for 4x 10GbE/OTU2, MPO12 Connector, Single Mode, QSFP10-4LR Format, 4x 10G Services via MPO Breakout, 1310 nm, 10 km Reach", partNumber: "1061800780-11", sap: "1472016", price: 179.28 }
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
