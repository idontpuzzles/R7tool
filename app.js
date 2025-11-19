// --- CONFIGURATION DATA ---

        // Contains all static data for the app

        const config = {

            twoSlotCards: [

                "16TCC-PCN-4GUS+10G",

                "10TCE-PCN-16GU+100G",

                "WCC-PCN-100G",

                "WCC-PCN-100GB",

                "MA-B5LT", // MA-B5LT is 2 slots

                "WCC-PCN-AES100GB-F"

            ],

            powerDraw: {

                "2TWCC-PCN-2G7U": "30W",

                "16TCC-PCN-4GUS+10G": "90W",

                "2WCC-PCN-10G": "45W",

                "4WCC-PCN-10G": "55W",

                "10TCE-PCN-16GU+100G": "100W",

                "WCC-PCN-100G": "100W",

                "WCC-PCN-100GB": "90W",

                "MA-B5LT": "118W"

                // 9TCE and AES100G-F missing, add if needed

            },

            cardNotes: {

                "4WCC-PCN-10G": "In 7HU shelf, use slots 3-4, 9-11, 16-18",

                "2TWCC-PCN-2G7U": "if MUXW is selected, install the network optic in NW",

                "MA-B5LT": "Please refer to documentation for optic slotting guidelines"

            },

            gigeNetworkOptics: [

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

            ],

            channels: [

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

            ],

            pathTemplates: {

                "2TWCC-PCN-2G7U": ["2.5GIG, 2TRANS: T1489/2.5GIG/NETWORK/FUNCTIONAL CHANNEL//MOVAZ/ADVA", "GIG-E: T1491/GIG-E/NETWORK/FUNCTIONAL CHANNEL//MOVAZ/ADVA"],

                "16TCC-PCN-4GUS+10G": ["2.5GIG, 2TRANS: T1489/2.5GIG/NETWORK/FUNCTIONAL CHANNEL//MOVAZ/ADVA", "GIG-E: T1491/GIG-E/NETWORK/FUNCTIONAL CHANNEL//MOVAZ/ADVA"],

                "2WCC-PCN-10G": ["- T1488/10GIG/NETWORK/FUNCTIONAL CHANNEL//MOVAZ/ADVA"],

                "4WCC-PCN-10G": ["- T1488/10GIG/NETWORK/FUNCTIONAL CHANNEL//MOVAZ/ADVA"],

                "10TCE-PCN-16GU+100G": ["- T1488/10GIG/NETWORK/FUNCTIONAL CHANNEL//MOVAZ/ADVA"],

                "WCC-PCN-100G": ["T2803/100GIG/NETWORK/FUNCTIONAL CHANNEL/ADVA R7 100GIG FC/MOVAZ/ADVA"],

                "WCC-PCN-100GB": ["T2803/100GIG/NETWORK/FUNCTIONAL CHANNEL/ADVA R7 100GIG FC/MOVAZ/ADVA"],

                "WCC-PCN-AES100GB-F": ["T2803/100GIG/NETWORK/FUNCTIONAL CHANNEL/ADVA R7 100GIG FC/MOVAZ/ADVA"],

                "MA-B5LT": ["OTU4-100G: T5044/OTU4/NETWORK/FUNCTIONAL CHANNEL/ODU4/MOVAZ/ADVA", "40GIG: T3147/40GIG/NETWORK/FUNCTIONAL CHANNEL//MOVAZ/ADVA", "OTU2-10G: T5045/OTU2/NETWORK/FUNCTIONAL CHANNEL/ODU2/MOVAZ/ADVA"]

            },

            networkOpticOptions: {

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

            },

            clientOpticOptions: {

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

            },

            // Defines the ports for each card. This will be used to build the modal form.

            cardPortDefinitions: {

                "default": [{ net: null, client: null, name: "Port 1" }], // For single-port cards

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

                // 10TCE, 100G cards, and MA-B5LT are special cases handled in the modal

            },

            // Defines the layout, slots, and rules for each shelf

            shelfDefinitions: {

                "1HU": {

                    disallowedCards: ["MA-B5LT"],

                    slots: ["1", "2"],

                    getPeerSlot: (slotId) => (slotId === '1' ? '2' : '1'),

                    render: (locationIndex, shelfLetter, diagramElement) => {

                        diagramElement.innerHTML = `

                            <div class="shelf-1hu">

                                <div class="shelf-1hu-power shelf-slot-disabled"></div>

                                <div class="shelf-1hu-ab-column">

                                    <div class="shelf-1hu-ab-slot shelf-slot-disabled flex items-center justify-center">B</div>

                                    <div class="shelf-1hu-ab-slot shelf-slot-disabled flex items-center justify-center">A</div>

                                </div>

                                <div class="shelf-1hu-main-slots-column">

                                    <div id="slot-${locationIndex}-${shelfLetter}-2" class="shelf-1hu-main-slot shelf-slot" data-location="${locationIndex}" data-shelf="${shelfLetter}" data-slot="2">

                                        <span class="text-xs font-normal" id="slot-card-name-${locationIndex}-${shelfLetter}-2"></span>

                                    </div>

                                    <div id="slot-${locationIndex}-${shelfLetter}-1" class="shelf-1hu-main-slot shelf-slot" data-location="${locationIndex}" data-shelf="${shelfLetter}" data-slot="1">

                                        <span class="text-xs font-normal" id="slot-card-name-${locationIndex}-${shelfLetter}-1"></span>

                                    </div>

                                </div>

                            </div>

                        `;

                    }

                },

                "7HU": {

                    disallowedCards: [

                        "10TCE-PCN-16GU+100G", "WCC-PCN-100G", "WCC-PCN-100GB", "MA-B5LT", "WCC-PCN-AES100GB-F"

                    ],

                    slots: ["3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18"],

                    getPeerSlot: (slotId) => {

                        const num = parseInt(slotId);

                        if (num < 3 || num >= 18) return null; // Slot 18 cannot have 2-slot cards (no slot 19)

                        return (num + 1).toString(); // Always use the slot to the right (e.g., 4 -> 5, 3 -> 4)

                    },

                    render: (locationIndex, shelfLetter, diagramElement) => {

                        let slotsHTML = '';

                        slotsHTML += `

                            <div class="shelf-7hu-slot-wrapper" style="flex-grow: 2;">

                                 <div class="flex flex-col h-full">

                                    <div class="flex justify-around"><span class="shelf-7hu-slot-label">1</span><span class="shelf-7hu-slot-label">2</span></div>

                                    <div class="shelf-slot-disabled flex-grow w-full flex items-center justify-center">PSU</div>

                                </div>

                            </div>

                        `;

                        for (let i = 3; i <= 18; i++) {

                            const slotId = i.toString();

                             slotsHTML += `

                                <div class="shelf-7hu-slot-wrapper">

                                    <span class="shelf-7hu-slot-label">${slotId}</span>

                                    <div id="slot-${locationIndex}-${shelfLetter}-${slotId}" class="shelf-slot" data-location="${locationIndex}" data-shelf="${shelfLetter}" data-slot="${slotId}">

                                        <span class="text-xs font-normal" id="slot-card-name-${locationIndex}-${shelfLetter}-${slotId}"></span>

                                    </div>

                                </div>

                             `;

                        }

                        slotsHTML += `

                            <div class="shelf-7hu-slot-wrapper" style="flex-grow: 2;">

                                <div class="flex flex-col h-full">

                                    <div class="flex justify-around"><span class="shelf-7hu-slot-label">19</span><span class="shelf-7hu-slot-label">20</span></div>

                                    <div class="shelf-slot-disabled flex-grow w-full flex items-center justify-center">PSU</div>

                                </div>

                            </div>

                        `;

                        diagramElement.innerHTML = `<div class="shelf-7hu">${slotsHTML}</div>`;

                    }

                },

                "9HU": {

                    disallowedCards: ["MA-B5LT"], // Same as 1HU

                    slots: ["3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18"], // Same as 7HU

                    getPeerSlot: (slotId) => { // Same as 7HU

                        const num = parseInt(slotId);

                        if (num < 3 || num >= 18) return null; // Slot 18 cannot have 2-slot cards (no slot 19)

                        return (num + 1).toString(); // Always use the slot to the right (e.g., 4 -> 5, 3 -> 4)

                    },

                    render: (locationIndex, shelfLetter, diagramElement) => { // Same render as 7HU

                        let slotsHTML = '';

                        slotsHTML += `

                            <div class="shelf-7hu-slot-wrapper" style="flex-grow: 2;">

                                 <div class="flex flex-col h-full">

                                    <div class="flex justify-around"><span class="shelf-7hu-slot-label">1</span><span class="shelf-7hu-slot-label">2</span></div>

                                    <div class="shelf-slot-disabled flex-grow w-full flex items-center justify-center">PSU</div>

                                </div>

                            </div>

                        `;

                        for (let i = 3; i <= 18; i++) {

                            const slotId = i.toString();

                             slotsHTML += `

                                <div class="shelf-7hu-slot-wrapper">

                                    <span class="shelf-7hu-slot-label">${slotId}</span>

                                    <div id="slot-${locationIndex}-${shelfLetter}-${slotId}" class="shelf-slot" data-location="${locationIndex}" data-shelf="${shelfLetter}" data-slot="${slotId}">

                                        <span class="text-xs font-normal" id="slot-card-name-${locationIndex}-${shelfLetter}-${slotId}"></span>

                                    </div>

                                </div>

                             `;

                        }

                        slotsHTML += `

                            <div class="shelf-7hu-slot-wrapper" style="flex-grow: 2;">

                                <div class="flex flex-col h-full">

                                    <div class="flex justify-around"><span class="shelf-7hu-slot-label">19</span><span class="shelf-7hu-slot-label">20</span></div>

                                    <div class="shelf-slot-disabled flex-grow w-full flex items-center justify-center">PSU</div>

                                </div>

                            </div>

                        `;

                        diagramElement.innerHTML = `<div class="shelf-7hu">${slotsHTML}</div>`;

                    }

                }

                // ... other shelf definitions (3HU, 12HU) will go here

            },

            // --- BOM DATABASE ---

            bomDatabase: {

                // --- Cards ---

                "2TWCC-PCN-2G7U": { category: "Card", description: "2-Port 2.7G Core Module, Dual Terminal XPDR or 2-Port MuxPDR, SFP client and network Ifs", partNumber: "1063702200", sap: "1426642", price: 724.00 },

                "16TCC-PCN-4GUS+10G": { category: "Card", description: "16-Port GigE, 10G Metro Core ADM Module with GFP Mapping, for GigE services, with 16x SFP client IFs and 2x SFP+ network IFs, 16TCC-PCN-4GUS+10G", partNumber: "1063701044", sap: "1439313", price: 1961.97 },

                "2WCC-PCN-10G": { category: "Card", description: "10G Channel Card Core Type with 2 pluggable network and 2 pluggable client interfaces", partNumber: "1063701000-01", sap: "1426657", price: 500.00 },

                "4WCC-PCN-10G": { category: "Card", description: "4-Terminal Core XPDR with 4x SFP+ client IFs and 4x SFP+ network Ifs", partNumber: "1063701002", sap: "1365489", price: 1511.03 },

                "10TCE-PCN-16GU+100G": { category: "Card", description: "10-Port 16G, 100G Universal Enterprise Muxponder with EFEC, 4x 28G Inverse Mux, CFP Pluggable Network IF and SFP+ w/ CDR Pluggable Client IFs (Not Included)", partNumber: "1063700077", sap: "1393651", price:  1933.49  },

                "WCC-PCN-100G": { category: "Card", description: "100G Core Transponder, CFP Pluggable Network IF and Client IF (Not Included)", partNumber: "1063700021", sap: "1365514", price: 2570.00 },

                "WCC-PCN-100GB": { category: "Card", description: "WCC-PCN-100GB 1063700023 ADVA OPTICAL NETWORKING", partNumber: "1063700023", sap: "1470524", price:  1509.08  },

                "MA-B5LT": { category: "Card", description: "OpenFabric+ 100G/200G Muxponder MA-B5LT", partNumber: "1063802162", sap: "1472015", price:  3260.77  },

                "9TCE-PCN-10GU+AES10G-F": { category: "Card", description: "10G TDM Card Enterprise Type with AES256 encryption, FIPS compliant, 1-2 pluggable network and 9-8 client IF", partNumber: "1063707672", sap: "1439286", price:  3692.85  },

                "WCC-PCN-AES100GB-F": { category: "Card", description: "100G Channel Card Core Type with AES256 encryption, FIPS compliant, pluggable client and network interface", partNumber: "1063700027", sap: "1439324", price:  5966.60  },

                // --- Optics (by Component Name from dropdown) ---

                // 2WCC

                "(1061701400) XFP/11G/DCTV/SM/LC": { category: "Optic", description: "Up to 11G XFP DWDM IF, Very Long Reach, C-Band Tunable, 81 Wavelengths", partNumber: "1061701400", sap: "1415603", price: 721.00 },

                "(0061701825) XFP/10G/850I/MM/LC": { category: "Optic", description: "10G XFP I/F for 850nm, intra office reach, 9.953 Gbit/s-10.709 Gbit/s", partNumber: "0061701825", sap: "1425763", price: 44.82 },

                "(0061701811) XFP/11G/1310S/SM/LC": { category: "Optic", description: "11G XFP I/F for 1310nm, standard reach, 9.953 Gbit/s-11.400 Gbit/s", partNumber: "0061701811", sap: "1426745", price: 29.43 },

                "(0061701812) XFP/11G/1550L/SM/LC": { category: "Optic", description: "11G XFP I/F for 1550nm, long reach, 9.953 Gbit/s-11.400 Gbit/s", partNumber: "0061701812", sap: "1426770", price: 181.74 },

                // 4WCC / 9TCE

                "(1061702000) SFP+/11GU/DCTV/SM/LC": { category: "Optic", description: "Up to 11G SFP+ DWDM IF, Very Long Reach, C-Band Tunable, 96 Wavelengths", partNumber: "1061702000", sap: "1365548", price: 586.42  },

                "(1061701854) SFP+/11G/850I/MM/LC": { category: "Optic", description: "10G/11G SFP+ IF, 850 nm, Intra-Office Reach", partNumber: "1061701854", sap: "1393776", price: 27.34 },

                "(1061701850) SFP+/11GU/1310S/SM/LC": { category: "Optic", description: "10G/11G SFP+ IF, 1310 nm, Short Reach", partNumber: "1061701850", sap: "1393802", price: 15.17 },

                "(1061702195) SFP+/11GU/C1550L/SM/LC": { category: "Optic", description: "Up to 11G SFP+ CWDM IF, Long Reach, CH #C1550", partNumber: "1061702195", sap: "1370618", price: 157.94 },

                // 10TCE

                "(1061700619) CFP/112G/#DCTC/SM/LC": { category: "Optic", description: "112G CFP DWDM IF, DP-QPSK Transmission with Coherent Receiver, for use with 100G Metro/Enterprise and Core Modules, Full C-Band Tunable (96 wavelengths), 50 GHz Locked, required when using FIPS.", partNumber: "1061700619", sap: "1377179", price: 6657.00  },

                "(1061700634) CFP/112G/#DCTCL/SM/LC": { category: "Optic", description: "CFP/112G/#DCTCL/SM/LC 1061700634 ADVA OPTICAL NETWORKING - DO NOT USE WITH FIPS ENCRYPTION", partNumber: "1061700634", sap: "1470584", price: 5824.00  },

                "(1061700635) CFP/112G/#DCTCA/SM/LC": { category: "Optic", description: "CFP/112G/#DCTCA/SM/LC - Lower cost option for 100G - DO NOT USE WITH FIPS ENCRYPTION", partNumber: "1061700635", sap: "1476641", price: 5274.23  },

                "(1061701865-02) SFP+CDR/10GU/850I/MM/LC": { category: "Optic", description: "8G/10G SFP+ If with CDR, 850 nm, Intra-Office Reach, 8.5 Gbit/s, 10.3125 Gbit/s, and 10.518 Gbit/s", partNumber: "1061701865", sap: "1409279", price: 25.94 },

                "(1061701863) SFP+CDR/11GU/1310S/SM/LC": { category: "Optic", description: "8G/10G SFP+ IF with CDR, 1310 nm, Standard Reach, 8.5 Gbit/s, 9.9533 Gbit/s, 10 Gbit/s, 10.3125 Gbit/s, 10.709 Gbit/s, 11.0491 Gbit/s, 11.0957 Gbit/s, and 11.3176 Gbit/s", partNumber: "1061701863", sap: "1409256", price: 22.46 },

                "(1061702395) SFP+CDR/11GU/C1550L/SM/LC": { category: "Optic", description: "Up to 11G SFP+ CWDM IF with CDR, Long Reach, CH #C1550", partNumber: "1061702395", sap: "1382486", price: 254.86  },

                // WCC-100GB / WCC-AES100GB-F

                "(1061800720) QSFP28/112G/LR4/SM/LC": { category: "Optic", description: "112G QSFP28 IF for 100GbE (no FEC) and OTU4, LC Connector, Single Mode, QSFP28-LR4 Format, 4x 28G Lanes on Shared Fibers, CWDM around 1310 nm, 10 km Reach", partNumber: "1061800720", sap: "1490045", price: 186.98 },

                "(1061800724) QSFP28/112G/SR4/MM/MPO": { category: "Optic", description: "112G QSFP28 IF for 100GbE (with IEEE 802.3bj FEC), OTU4 (with GFEC), 25GbE, 40GbE, 16G FC, and 32G FC, MPO Connector, Multi-Mode, QSFP28-SR4 Format, 4x 28G Lanes on Separate Ribbon Fibers, 850 nm, 100 m Reach", partNumber: "1061800724", sap: "1438778", price: 75.43 },

                "(1061800756) QSFP28/103G/CWDM4/SM/LC": { category: "Optic", description: "QSFP28-CWDM4, LC, 4x28G, 2km, CWDM around 1310nm, grey, 100GBE (no FEC)", partNumber: "1061800756", sap: "1438779", price: 143.89  },

                // WCC-100G

                "(1061700655-02) CFP/112G/LR4/SM/LC": { category: "Optic", description: "112G CFP IF for 100GbE and OTU4, 100G LR4 Format, 4x 1310nm, 10 km Reach", partNumber: "1061700655", sap: "1391566", price: 1169.88 },

                "(1061700656) CFP/112G/SR10/MM/MPO": { category: "Optic", description: "112G CFP INTERFACE FOR 100GBE 100G SR10 FORMAT 10X 850NM LANES 300 METER REACH", partNumber: "1061700656", sap: "1365519", price: 4757.00 },

                // GIGE Cards (2TWCC, 16TCC)

                "(0061705844) SFP/2G1/850I/MM/LC": { category: "Optic", description: "SFP client I/F for 850nm, intra office reach, 100 Mbit/s-2.125 Gbit/s", partNumber: "0061705844", sap: "1426912", price: 20.55 },

                "(0061705805) SFP/2G5U/1310S/SM/LC": { category: "Optic", description: "SFP client I/F for 1310nm, standard reach, 100 Mbit/s-2.666 Gbit/s", partNumber: "0061705805", sap: "1426885", price: 18.69 },

                "(0061704495) SFP/2G5U/C1550V/SM/LC": { category: "Optic", description: "Up to 2.7G SFP CWDM IF, Very Long Reach, CH #C1550", partNumber: "0061704495", sap: "1429537", price: 53.94 },

                // MA-B5LT

                "(1061700631) CFP2/224G/#DCTC/SM/LC": { category: "Optic", description: "CFP2/224G/#DCTC/SM/LC", partNumber: "1061700631", sap: "1472021", price: 7696.00 },

                "(1061700633) CFP2/224G/#DCTCB/SM/LC": { category: "Optic", description: "CFP2/224G/#DCTCB/SM/LC - lower cost option for 200G", partNumber: "1061700633", sap: "1476640", price: 5468.37 },

                "(1061800780) QSFP10/11G/4LR/SM/MPO": { category: "Optic", description: "4x 10G QSFP10 IF for 4x 10GbE/OTU2, MPO12 Connector, Single Mode, QSFP10-4LR Format, 4x 10G Services via MPO Breakout, 1310 nm, 10 km Reach", partNumber: "1061800780-11", sap: "1472016", price: 179.28  }

            }

        };

        // Add GIGE tunable optics to the BOM database

        config.gigeNetworkOptics.forEach(opticName => {

            if (!config.bomDatabase[opticName]) {

                config.bomDatabase[opticName] = { category: "Optic", description: "pluggable SFP, GIGE Tunable", partNumber: "TBD", sap: "TBD", price: 320.00 };

            }

        });

        // --- APPLICATION STATE ---

        // Holds all the dynamic data

        const state = {

            advancedConfig: {}, // { 1: { clli: "...", shelfA: { shelfNum: "1", shelfSize: "7HU", slots: {...} }, shelfB: {...} } }

            currentModalData: {} // { locationIndex, shelfLetter, slotId, shelfSize }

        };

        // --- DOM ELEMENTS ---

        // Cache all major DOM elements

        const dom = {

            locationsSelect: document.getElementById('locations'),

            exportBOMButton: document.getElementById('exportBOMButton'),

            locationFormsContainer: document.getElementById('locationFormsContainer'),

            summaryBlock: document.getElementById('summary-code-block'),

            templateOutput: document.getElementById('templateOutput'),

            pathTemplatesOutput: document.getElementById('pathTemplatesOutput'),

            pathTemplatesContent: document.getElementById('pathTemplatesContent'),

            modal: document.getElementById('slotConfigModal'),

            modalTitle: document.getElementById('slotConfigTitle'),

            modalForm: document.getElementById('slotConfigForm'),

            modalSaveButton: document.getElementById('saveSlotConfigButton'),

            modalClearButton: document.getElementById('clearSlotConfigButton'),

            modalCancelButton: document.getElementById('cancelSlotConfigButton'),

            modalCloseButton: document.getElementById('closeModalButton'),

            changelogButton: document.getElementById('changelogButton'),

            changelogModal: document.getElementById('changelogModal'),

            closeChangelogButton: document.getElementById('closeChangelogButton')

            // REMOVED Gemini elements

        };

        // --- APPLICATION LOGIC (App Object) ---

        const app = {

            // --- Initialization ---

            init: () => {

                app.addGlobalListeners();

                app.renderLocationForms(); // Load the default location for advanced view

            },

            // --- Global Event Listeners ---

            addGlobalListeners: () => {

                dom.locationsSelect.addEventListener('change', app.renderLocationForms);

                dom.exportBOMButton.addEventListener('click', app.exportBOM);

                // Listeners for dynamic content in the location forms

                dom.locationFormsContainer.addEventListener('input', (e) => {

                    const locationIndex = e.target.dataset.locationIndex;

                    if (!locationIndex) return;

                    app.initializeLocationData(locationIndex);

                    const shelfLetter = e.target.dataset.shelf; // 'A' or 'B'

                    const shelfKey = `shelf${shelfLetter}`;

                    if (e.target.id.startsWith('clli-')) {

                        state.advancedConfig[locationIndex].clli = e.target.value;

                    } else if (e.target.id.startsWith('shelfNum-')) {

                        if (!shelfLetter) return;

                        const shelfNum = e.target.value.trim();

                        const shelfSizeSelect = document.getElementById(`shelfSize-${locationIndex}-${shelfLetter}`);

                        if (!state.advancedConfig[locationIndex][shelfKey]) {

                             state.advancedConfig[locationIndex][shelfKey] = { slots: {} };

                        }

                        state.advancedConfig[locationIndex][shelfKey].shelfNum = shelfNum;

                        if (shelfNum) {

                            shelfSizeSelect.disabled = false;

                            if (shelfSizeSelect.value === '') {

                                shelfSizeSelect.querySelector('option').innerText = 'Select Size';

                            }

                        } else {

                            shelfSizeSelect.disabled = true;

                            shelfSizeSelect.value = ''; // Reset selection

                            shelfSizeSelect.querySelector('option').innerText = 'Enter Shelf # first';

                            app.renderShelfDiagram(locationIndex, shelfLetter); // Clear the diagram

                        }

                    }

                });

                dom.locationFormsContainer.addEventListener('change', (e) => {

                    const locationIndex = e.target.dataset.locationIndex;

                    if (!locationIndex) return;

                    app.initializeLocationData(locationIndex);

                    const shelfLetter = e.target.dataset.shelf; // 'A' or 'B'

                    if (e.target.classList.contains('location-shelf-size')) {

                        if (!shelfLetter) return;

                        app.renderShelfDiagram(locationIndex, shelfLetter);

                    } else if (e.target.classList.contains('second-shelf-toggle')) {

                        app.handleSecondShelfToggle(locationIndex, e.target.checked);

                    }

                });

                // Modal listeners

                dom.modalSaveButton.addEventListener('click', app.saveSlotConfig);

                dom.modalClearButton.addEventListener('click', app.clearSlotConfig);

                dom.modalCancelButton.addEventListener('click', app.closeModal);

                dom.modalCloseButton.addEventListener('click', app.closeModal);

                // Changelog listeners

                dom.changelogButton.addEventListener('click', () => dom.changelogModal.classList.remove('hidden'));

                dom.closeChangelogButton.addEventListener('click', () => dom.changelogModal.classList.add('hidden'));

                // REMOVED Gemini listeners

            },

            // --- Location & Shelf Rendering ---

            initializeLocationData: (locationIndex) => {

                if (!state.advancedConfig[locationIndex]) {

                    state.advancedConfig[locationIndex] = {

                        clli: '',

                        shelfA: { slots: {} },

                        shelfB: {}

                    };

                }

            },

            createLocationFormHTML: (locationIndex) => {

                // Fixed the `after:content['']` syntax error here

                return `

                    <div class="location-form-wrapper" id="location-form-${locationIndex}">

                       <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">LOCATION ${locationIndex}</h2>

                       <div class="space-y-4">

                            <!-- Location Info Row -->

                            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">

                                <div>

                                    <label for="clli-${locationIndex}" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">CLLI</label>

                                    <input type="text" id="clli-${locationIndex}" data-location-index="${locationIndex}" placeholder="Enter CLLI" class="mt-1 block w-full py-2 px-3 text-base border-gray-300 dark:border-gray-600 sm:text-sm rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200">

                                </div>

                                <div>

                                    <label for="shelfNum-${locationIndex}-A" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Shelf #</label>

                                    <input type="text" id="shelfNum-${locationIndex}-A" data-location-index="${locationIndex}" data-shelf="A" placeholder="Enter Sh #" class="mt-1 block w-full py-2 px-3 text-base border-gray-300 dark:border-gray-600 sm:text-sm rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200">

                                </div>

                                <div>

                                    <label for="shelfSize-${locationIndex}-A" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Shelf Size</label>

                                    <select id="shelfSize-${locationIndex}-A" data-location-index="${locationIndex}" data-shelf="A" class="location-shelf-size mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200" disabled>

                                        <option value="">Enter Shelf # first</option>

                                        <option value="1HU">1HU</option>

                                        <option value="3HU">3HU</option>

                                        <option value="7HU">7HU</option>

                                        <option value="9HU">9HU</option>

                                        <option value="12HU">12HU</option>

                                    </select>

                                </div>

                            </div>

                            <!-- Shelf Diagram Placeholder -->

                            <div id="shelf-diagram-${locationIndex}-A" class="shelf-diagram text-gray-500 dark:text-gray-400">

                                Shelf Diagram will appear here based on Shelf Size selection.

                            </div>

                       </div>

                       <!-- Second Shelf Toggle -->

                        <div class="flex items-center space-x-2 mt-4">

                            <label for="secondShelf-${locationIndex}" class="text-sm font-medium text-gray-700 dark:text-gray-300">Second Shelf?</label>

                            <label for="secondShelf-${locationIndex}" class="inline-flex relative items-center cursor-pointer">

                                <input type="checkbox" id="secondShelf-${locationIndex}" data-location-index="${locationIndex}" class="second-shelf-toggle sr-only peer">

                                <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-500 peer-checked:bg-blue-600"></div>

                            </label>

                        </div>

                        <!-- Container for Second Shelf -->

                        <div id="second-shelf-container-${locationIndex}" class="hidden mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 space-y-4">

                            <!-- This will be populated by JS -->

                        </div>

                   </div>

                `;

            },

            renderLocationForms: () => {

                const numLocations = parseInt(dom.locationsSelect.value, 10);

                dom.locationFormsContainer.innerHTML = ''; // Clear existing forms

                // Clear the config data for locations that are being removed

                Object.keys(state.advancedConfig).forEach(locIndex => {

                    if (locIndex > numLocations) {

                        delete state.advancedConfig[locIndex];

                    }

                });

                for (let i = 1; i <= numLocations; i++) {

                    const formHTML = app.createLocationFormHTML(i);

                    dom.locationFormsContainer.insertAdjacentHTML('beforeend', formHTML);

                    app.initializeLocationData(i);

                    // --- Restore Data ---

                    const locData = state.advancedConfig[i];

                    if (locData.clli) {

                        document.getElementById(`clli-${i}`).value = locData.clli;

                    }

                    // Restore Shelf A

                    const shelfA = locData.shelfA;

                    if (shelfA && shelfA.shelfNum) {

                        const shelfNumInput = document.getElementById(`shelfNum-${i}-A`);

                        const shelfSizeSelect = document.getElementById(`shelfSize-${i}-A`);

                        shelfNumInput.value = shelfA.shelfNum;

                        shelfSizeSelect.disabled = false;

                        shelfSizeSelect.value = shelfA.shelfSize;

                        app.renderShelfDiagram(i, 'A'); // Re-render the diagram

                    }

                    // Restore Shelf B

                    const shelfB = locData.shelfB;

                    if (shelfB && shelfB.shelfNum) {

                        const secondShelfToggle = document.getElementById(`secondShelf-${i}`);

                        secondShelfToggle.checked = true;

                        app.handleSecondShelfToggle(i, true); // Create the form

                        const shelfNumInputB = document.getElementById(`shelfNum-${i}-B`);

                        const shelfSizeSelectB = document.getElementById(`shelfSize-${i}-B`);

                        shelfNumInputB.value = shelfB.shelfNum;

                        shelfSizeSelectB.disabled = false;

                        shelfSizeSelectB.value = shelfB.shelfSize;

                        app.renderShelfDiagram(i, 'B'); // Re-render the diagram

                    }

                }

                app.updateSOW();

            },

            handleSecondShelfToggle: (locationIndex, isChecked) => {

                const container = document.getElementById(`second-shelf-container-${locationIndex}`);

                if (!container) return;

                if (isChecked) {

                    const shelfB_HTML = `

                        <h3 class="text-lg font-semibold text-gray-800 dark:text-white">Shelf B</h3>

                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">

                            <div>

                                <label for="shelfNum-${locationIndex}-B" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Shelf #</label>

                                <input type="text" id="shelfNum-${locationIndex}-B" data-location-index="${locationIndex}" data-shelf="B" placeholder="Enter Sh #" class="mt-1 block w-full py-2 px-3 text-base border-gray-300 dark:border-gray-600 sm:text-sm rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200">

                            </div>

                            <div>

                                <label for="shelfSize-${locationIndex}-B" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Shelf Size</label>

                                <select id="shelfSize-${locationIndex}-B" data-location-index="${locationIndex}" data-shelf="B" class="location-shelf-size mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200" disabled>

                                    <option value="">Enter Shelf # first</option>

                                    <option value="1HU">1HU</option>

                                    <option value="3HU">3HU</option>

                                    <option value="7HU">7HU</option>

                                    <option value="9HU">9HU</option>

                                    <option value="12HU">12HU</option>

                                </select>

                            </div>

                        </div>

                        <div id="shelf-diagram-${locationIndex}-B" class="shelf-diagram text-gray-500 dark:text-gray-400">

                            Shelf Diagram will appear here based on Shelf Size selection.

                        </div>

                    `;

                    container.innerHTML = shelfB_HTML;

                    container.classList.remove('hidden');

                    state.advancedConfig[locationIndex].shelfB = {

                        shelfNum: '',

                        shelfSize: '',

                        slots: {}

                    };

                } else {

                    container.innerHTML = '';

                    container.classList.add('hidden');

                    delete state.advancedConfig[locationIndex].shelfB;

                }

                app.updateSOW();

            },

            renderShelfDiagram: (locationIndex, shelfLetter) => {

                const shelfSize = document.getElementById(`shelfSize-${locationIndex}-${shelfLetter}`).value;

                const diagramElement = document.getElementById(`shelf-diagram-${locationIndex}-${shelfLetter}`);

                const shelfKey = `shelf${shelfLetter}`;

                const locationData = state.advancedConfig[locationIndex] || {};

                const shelfData = locationData[shelfKey] || { slots: {} };

                if (shelfData.shelfSize !== shelfSize) {

                    shelfData.slots = {};

                }

                shelfData.shelfNum = document.getElementById(`shelfNum-${locationIndex}-${shelfLetter}`).value;

                shelfData.shelfSize = shelfSize;

                state.advancedConfig[locationIndex][shelfKey] = shelfData;

                if (config.shelfDefinitions[shelfSize]) {

                    config.shelfDefinitions[shelfSize].render(locationIndex, shelfLetter, diagramElement);

                    // Add click listeners to the new slots

                    diagramElement.querySelectorAll('.shelf-slot').forEach(slot => {

                        slot.addEventListener('click', () => app.handleSlotClick(locationIndex, shelfLetter, slot.dataset.slot));

                    });

                } else {

                    diagramElement.innerHTML = `<span class="text-gray-500 dark:text-gray-400">Shelf Diagram will appear here based on Shelf Size selection.</span>`;

                }

                app.updateShelfVisuals(locationIndex, shelfLetter);

                app.updateSOW();

            },

            updateShelfVisuals: (locationIndex, shelfLetter) => {

                const shelfKey = `shelf${shelfLetter}`;

                const slotsConfig = state.advancedConfig[locationIndex]?.[shelfKey]?.slots || {};

                const shelfSize = document.getElementById(`shelfSize-${locationIndex}-${shelfLetter}`).value;

                const rules = config.shelfDefinitions[shelfSize];

                if (!rules) return;

                rules.slots.forEach(slotId => {

                    const slotElement = document.getElementById(`slot-${locationIndex}-${shelfLetter}-${slotId}`);

                    const slotNameElement = document.getElementById(`slot-card-name-${locationIndex}-${shelfLetter}-${slotId}`);

                    if (!slotElement || !slotNameElement) return;

                    // Find the wrapper element for 7HU/9HU shelves to add class for wider slots
                    const wrapperElement = slotElement.closest('.shelf-7hu-slot-wrapper');

                    const slotData = slotsConfig[slotId];

                    if (slotData) {

                        if (slotData.occupiedBy) {

                            slotElement.className = 'shelf-slot occupied';

                            slotNameElement.innerText = `(Used by Slot ${slotData.occupiedBy})`;

                            // Add class to wrapper to make it wider (occupied slot is part of 2-slot card)
                            if (wrapperElement) wrapperElement.classList.add('has-configured-slot');

                        } else {

                            slotElement.className = 'shelf-slot configured';

                            slotNameElement.innerText = slotData.cardType;

                            // Add class to wrapper to make it wider
                            if (wrapperElement) wrapperElement.classList.add('has-configured-slot');

                        }

                    } else {

                        slotElement.className = 'shelf-slot';

                        if (shelfSize === '1HU') {

                            slotNameElement.innerText = `Slot ${slotId}`;

                        } else {

                            slotNameElement.innerText = '';

                        }

                        // Remove configured class from wrapper if slot is empty
                        if (wrapperElement) wrapperElement.classList.remove('has-configured-slot');

                    }

                });

            },

            // --- Modal Logic ---

            handleSlotClick: (locationIndex, shelfLetter, slotId) => {

                const slotElement = document.getElementById(`slot-${locationIndex}-${shelfLetter}-${slotId}`);

                const shelfSize = document.getElementById(`shelfSize-${locationIndex}-${shelfLetter}`).value;

                const rules = config.shelfDefinitions[shelfSize];

                if (!rules) return;

                // If slot is occupied by a 2-slot card, redirect to the left slot
                if(slotElement.classList.contains('occupied')) {
                    const shelfKey = `shelf${shelfLetter}`;
                    const slotData = state.advancedConfig[locationIndex]?.[shelfKey]?.slots?.[slotId];
                    if (slotData && slotData.occupiedBy) {
                        // Redirect to the left slot (the actual card slot)
                        slotId = slotData.occupiedBy;
                    } else {
                        return; // Do nothing if the slot is occupied but not by a 2-slot card
                    }
                }

                state.currentModalData = { locationIndex, shelfLetter, slotId, shelfSize };

                const shelfNum = state.advancedConfig[locationIndex][`shelf${shelfLetter}`].shelfNum;

                dom.modalTitle.innerText = `Configure Location ${locationIndex} (Shelf ${shelfNum}) - Slot ${slotId}`;

                app.buildModalForm(locationIndex, shelfLetter, slotId);

                dom.modal.classList.remove('hidden');

            },

            closeModal: () => {

                dom.modal.classList.add('hidden');

            },

            buildModalForm: (locationIndex, shelfLetter, slotId) => {

                dom.modalForm.innerHTML = ''; // Clear previous form

                const { shelfSize } = state.currentModalData;

                const rules = config.shelfDefinitions[shelfSize];

                const slotData = (state.advancedConfig[locationIndex]?.[`shelf${shelfLetter}`]?.slots || {})[slotId] || {};

                // --- Base Form (Toggles, Card Type) ---

                const baseFormHTML = `

                    <div class="flex items-center justify-between mb-4">

                        <div class="flex items-center space-x-4">

                             <div class="flex items-center">

                                <label for="modalDecom" class="text-sm font-medium text-gray-700 dark:text-gray-300 mr-3">Decom</label>

                                <label for="modalDecom" class="inline-flex relative items-center cursor-pointer">

                                    <input type="checkbox" id="modalDecom" class="sr-only peer" ${slotData.isDecom ? 'checked' : ''}>

                                    <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-500 peer-checked:bg-blue-600"></div>

                                </label>

                            </div>

                            <div class="flex items-center">

                                <label for="modalOpticsOnly" class="text-sm font-medium text-gray-700 dark:text-gray-300 mr-3">Optics Only</label>

                                <label for="modalOpticsOnly" class="inline-flex relative items-center cursor-pointer">

                                    <input type="checkbox" id="modalOpticsOnly" class="sr-only peer" ${slotData.isOpticsOnly ? 'checked' : ''}>

                                    <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-500 peer-checked:bg-blue-600"></div>

                                </label>

                            </div>

                        </div>

                    </div>

                    <div>

                        <div class="flex justify-between items-center mb-2">

                            <label for="modalCardType" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Card Type</label>

                            <span id="modal-power-draw" class="text-sm font-semibold text-red-500 hidden"></span>

                        </div>

                        <select id="modalCardType" class="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200">

                            ${app.getCardTypeOptionsHTML(rules, slotId, slotData.cardType)}

                        </select>

                        <p id="modal-card-note" class="text-red-600 text-sm mt-2 hidden"></p>

                    </div>

                    <div id="modalOpticsPortsContainer" class="space-y-6 mt-6">

                        <!-- Port forms will be injected here -->

                    </div>

                `;

                dom.modalForm.innerHTML = baseFormHTML;

                // --- Add listeners for this new form ---

                const modalCardTypeSelect = document.getElementById('modalCardType');

                modalCardTypeSelect.addEventListener('change', app.handleModalCardTypeChange);

                // --- Trigger change to render ports ---

                app.handleModalCardTypeChange();

            },

            getCardTypeOptionsHTML: (rules, slotId, selectedCard) => {

                const peerSlotId = rules.getPeerSlot ? rules.getPeerSlot(slotId) : null;

                const peerSlotData = peerSlotId ? (state.advancedConfig[state.currentModalData.locationIndex]?.[`shelf${state.currentModalData.shelfLetter}`]?.slots || {})[peerSlotId] : null;

                const isPeerSlotFilled = peerSlotData && !peerSlotData.occupiedBy; // Is it filled with a *card*, not just an 'occupied' marker

                // Check if this slot is already occupied by a 2-slot card from the left (for 7HU/9HU shelves)
                const currentSlotData = (state.advancedConfig[state.currentModalData.locationIndex]?.[`shelf${state.currentModalData.shelfLetter}`]?.slots || {})[slotId];
                const isCurrentSlotOccupied = currentSlotData && currentSlotData.occupiedBy; // This slot is the right slot of a 2-slot card

                let optionsHTML = '<option value="">Select a Card Type</option>';

                const cardGroups = {

                    "GIGE": ["2TWCC-PCN-2G7U", "16TCC-PCN-4GUS+10G"],

                    "10G Cards": ["2WCC-PCN-10G", "4WCC-PCN-10G", "10TCE-PCN-16GU+100G"],

                    "100G Cards": ["WCC-PCN-100G", "WCC-PCN-100GB"],

                    "High Density": ["MA-B5LT"],

                    "Encrypted Cards": ["9TCE-PCN-10GU+AES10G-F", "WCC-PCN-AES100GB-F"]

                };

                Object.entries(cardGroups).forEach(([groupName, cards]) => {

                    let groupOptions = '';

                    cards.forEach(card => {

                        // Rule 1: Is card allowed in this shelf?

                        if (rules.disallowedCards.includes(card)) return;

                        // Rule 1b: Is this slot already occupied by a 2-slot card from the left?
                        if (isCurrentSlotOccupied) return; // Slot is occupied by a 2-slot card (this is the right slot)

                        // Rule 2: Is it a 2-slot card?
                        const isTwoSlot = config.twoSlotCards.includes(card);

                        // For 2-slot cards, need a slot to the right (peerSlotId must exist)
                        if (isTwoSlot && !peerSlotId) return; // Can't add 2-slot card if no slot to the right (e.g., slot 18)

                        // Rule 3: Is it a 2-slot card and the peer slot is filled?
                        if (isTwoSlot && isPeerSlotFilled) return; // Can't add 2-slot card if peer slot is occupied

                        // Rule 4: Is it a 1-slot card and trying to install in the right slot of a 2-slot card?
                        // This is already handled by Rule 1b (isCurrentSlotOccupied), so we don't need this check

                        const selected = (card === selectedCard) ? 'selected' : '';

                        groupOptions += `<option value="${card}" ${selected}>${card}</option>`;

                    });

                    if (groupOptions) {

                        optionsHTML += `<optgroup label="---${groupName}---">${groupOptions}</optgroup>`;

                    }

                });

                return optionsHTML;

            },

            handleModalCardTypeChange: () => {

                const cardType = document.getElementById('modalCardType').value;

                const powerDrawEl = document.getElementById('modal-power-draw');

                const cardNoteEl = document.getElementById('modal-card-note');

                const portsContainer = document.getElementById('modalOpticsPortsContainer');

                portsContainer.innerHTML = ''; // Clear existing ports

                // Show/Hide Power

                if (cardType && config.powerDraw[cardType]) {

                    powerDrawEl.innerText = `Max Power = ${config.powerDraw[cardType]}`;

                    powerDrawEl.classList.remove('hidden');

                } else {

                    powerDrawEl.classList.add('hidden');

                }

                // Show/Hide Note

                if (cardType && config.cardNotes[cardType]) {

                    cardNoteEl.innerText = config.cardNotes[cardType];

                    cardNoteEl.classList.remove('hidden');

                } else {

                    cardNoteEl.classList.add('hidden');

                }

                if (!cardType) return; // No card selected, do nothing else

                // --- Build Port Forms ---

                const { locationIndex, shelfLetter, slotId } = state.currentModalData;

                const slotData = (state.advancedConfig[locationIndex]?.[`shelf${shelfLetter}`]?.slots || {})[slotId] || {};

                if (cardType === '10TCE-PCN-16GU+100G') {

                    // Special Case: 10TCE

                    portsContainer.innerHTML = app.buildModalPortForm_10TCE(slotData.optics ? slotData.optics[0] : null, slotData.numClientOptics, slotData.clientOptic);

                } else if (cardType === 'MA-B5LT') {

                    // Special Case: MA-B5LT

                    portsContainer.innerHTML = app.buildModalPortForm_MAB5LT(slotData.optics ? slotData.optics[0] : null, slotData.hdClientOptics);

                } else {

                    // Standard Case

                    const portDefs = config.cardPortDefinitions[cardType] || config.cardPortDefinitions["default"];

                    let portsHTML = '';

                    portDefs.forEach((port, index) => {

                        const portData = (slotData.optics && slotData.optics[index]) ? slotData.optics[index] : null;

                        portsHTML += app.buildModalPortForm_Standard(port, index, portData);

                    });

                    portsContainer.innerHTML = portsHTML;

                }

            },

            // --- Modal Form Builders ---

            buildModalPortForm_Standard: (port, index, data) => {

                const cardType = document.getElementById('modalCardType').value;

                data = data || {}; // Ensure data is not null

                // Autofill logic

                let netSlotVal = port.net || '';

                let clientSlotVal = port.client || data.clientOpticSlot || '';

                if (cardType === '9TCE-PCN-10GU+AES10G-F') { netSlotVal = 'N1'; clientSlotVal = 'C1'; }
                if (cardType === 'WCC-PCN-100G' || cardType === 'WCC-PCN-100GB') {netSlotVal = 'N'; clientSlotVal = 'C'}
                

                const isGIGE = (cardType === '2TWCC-PCN-2G7U');

                // Network Optic Options

                let netOpticOptions = `<option value="">Pick an optic</option>`;

                const netOptions = isGIGE ? config.gigeNetworkOptics : (config.networkOpticOptions[cardType] || []);

                netOptions.forEach(opt => {

                    netOpticOptions += `<option value="${opt}" ${data.networkOptic === opt ? 'selected' : ''}>${opt}</option>`;

                });

                // Client Optic Options

                let clientOpticOptions = `<option value="">Pick an optic</option>`;

                (config.clientOpticOptions[cardType] || []).forEach(opt => {

                    clientOpticOptions += `<option value="${opt}" ${data.clientOptic === opt ? 'selected' : ''}>${opt}</option>`;

                });

                // Channel Options

                let channelOptions = `<option value="">Select Channel</option>`;

                config.channels.forEach(ch => {

                    channelOptions += `<option value="${ch}" ${data.channel === ch ? 'selected' : ''}>${ch}</option>`;

                });

                return `

                    <div class="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">

                        <h4 class="text-lg font-semibold text-gray-800 dark:text-white mb-4">${port.name}</h4>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            <!-- Network Optic -->

                            <div>

                                <label for="modalNetOptic-${index}" class="block text-sm font-medium">Network Optic</label>

                                <select id="modalNetOptic-${index}" class="port-field ${app.getModalFieldClasses()}">

                                    ${netOpticOptions}

                                </select>

                            </div>

                            <!-- Network Optic Slot -->

                            <div>

                                <label for="modalNetSlot-${index}" class="block text-sm font-medium">Network Optic Slot</label>

                                <input type="text" id="modalNetSlot-${index}" value="${netSlotVal}" ${port.net ? 'disabled' : ''} class="port-field ${app.getModalFieldClasses(port.net ? true : false)}">

                            </div>

                            <!-- Client Optic -->

                            <div>

                                <label for="modalClientOptic-${index}" class="block text-sm font-medium">Client Optic</label>

                                <select id="modalClientOptic-${index}" class="port-field ${app.getModalFieldClasses()}">

                                    ${clientOpticOptions}

                                </select>

                            </div>

                            <!-- Client Optic Slot -->

                            <div>

                                <label for="modalClientSlot-${index}" class="block text-sm font-medium">Client Optic Slot</label>

                                <input type="text" id="modalClientSlot-${index}" value="${clientSlotVal}" ${port.client ? 'disabled' : ''} class="port-field ${app.getModalFieldClasses(port.client ? true : false)}">

                            </div>

                            <!-- Filter Shelf -->

                            <div>

                                <label for="modalFilterShelf-${index}" class="block text-sm font-medium">Filter Shelf</label>

                                <input type="text" id="modalFilterShelf-${index}" value="${data.filterShelf || ''}" class="port-field ${app.getModalFieldClasses()}">

                            </div>

                            <!-- Channel -->

                            <div>

                                <label for="modalChannel-${index}" class="block text-sm font-medium">Channel</label>

                                <select id="modalChannel-${index}" class="port-field ${app.getModalFieldClasses()}">

                                    ${channelOptions}

                                </select>

                            </div>

                            <!-- GIGE Transmit Type (Conditional) -->

                            ${isGIGE ? `

                            <div>

                                <label for="modalTransmitType-${index}" class="block text-sm font-medium">Transmit type</label>

                                <select id="modalTransmitType-${index}" class="port-field ${app.getModalFieldClasses()}">

                                    <option value="">Select Type</option>

                                    <option value="2TRANS" ${data.transmitType === '2TRANS' ? 'selected' : ''}>2TRANS</option>

                                    <option value="MUXW" ${data.transmitType === 'MUXW' ? 'selected' : ''}>MUXW</option>

                                </select>

                            </div>

                            ` : ''}

                        </div>

                    </div>

                `;

            },

            buildModalPortForm_10TCE: (data, numClients, clientOptic) => {

                data = data || {};

                numClients = numClients || 1;

                clientOptic = clientOptic || '';

                const cardType = "10TCE-PCN-16GU+100G";

                // Network Optic Options

                let netOpticOptions = `<option value="">Pick an optic</option>`;

                (config.networkOpticOptions[cardType] || []).forEach(opt => {

                    netOpticOptions += `<option value="${opt}" ${data.networkOptic === opt ? 'selected' : ''}>${opt}</option>`;

                });

                // Client Optic Options

                let clientOpticOptions = `<option value="">Pick an optic</option>`;

                (config.clientOpticOptions[cardType] || []).forEach(opt => {

                    clientOpticOptions += `<option value="${opt}" ${clientOptic === opt ? 'selected' : ''}>${opt}</option>`;

                });

                // Channel Options

                let channelOptions = `<option value="">Select Channel</option>`;

                config.channels.forEach(ch => {

                    channelOptions += `<option value="${ch}" ${data.channel === ch ? 'selected' : ''}>${ch}</option>`;

                });

                // Number of Clients Options

                let numClientsOptions = '';

                for (let i = 1; i <= 10; i++) {

                    numClientsOptions += `<option value="${i}" ${numClients == i ? 'selected' : ''}>${i}</option>`;

                }

                return `

                    <div class="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">

                        <h4 class="text-lg font-semibold text-gray-800 dark:text-white mb-4">Port 1 (N/C1-C10)</h4>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            <!-- Network Optic -->

                            <div>

                                <label for="modalNetOptic-0" class="block text-sm font-medium">Network Optic</label>

                                <select id="modalNetOptic-0" class="port-field ${app.getModalFieldClasses()}">

                                    ${netOpticOptions}

                                </select>

                            </div>

                            <!-- Network Optic Slot -->

                            <div>

                                <label for="modalNetSlot-0" class="block text-sm font-medium">Network Optic Slot</label>

                                <input type="text" id="modalNetSlot-0" value="N" disabled class="port-field ${app.getModalFieldClasses(true)}">

                            </div>

                            <!-- Client Optic -->

                            <div>

                                <label for="modalClientOptic" class="block text-sm font-medium">Client Optic</label>

                                <select id="modalClientOptic" class="port-field ${app.getModalFieldClasses()}">

                                    ${clientOpticOptions}

                                </select>

                            </div>

                            <!-- Number of Client Optics -->

                            <div>

                                <label for="modalNumClients" class="block text-sm font-medium">Number of Client Optics</label>

                                <select id="modalNumClients" class="port-field ${app.getModalFieldClasses()}">

                                    ${numClientsOptions}

                                </select>

                            </div>

                            <!-- Filter Shelf -->

                            <div>

                                <label for="modalFilterShelf-0" class="block text-sm font-medium">Filter Shelf</label>

                                <input type="text" id="modalFilterShelf-0" value="${data.filterShelf || ''}" class="port-field ${app.getModalFieldClasses()}">

                            </div>

                            <!-- Channel -->

                            <div>

                                <label for="modalChannel-0" class="block text-sm font-medium">Channel</label>

                                <select id="modalChannel-0" class="port-field ${app.getModalFieldClasses()}">

                                    ${channelOptions}

                                </select>

                            </div>

                        </div>

                    </div>

                `;

            },

            buildModalPortForm_MAB5LT: (data, hdClientOptics) => {

                data = data || {};

                hdClientOptics = hdClientOptics || ["", "", "", "", ""];

                const cardType = "MA-B5LT";

                // Network Optic Options

                let netOpticOptions = `<option value="">Pick an optic</option>`;

                (config.networkOpticOptions[cardType] || []).forEach(opt => {

                    netOpticOptions += `<option value="${opt}" ${data.networkOptic === opt ? 'selected' : ''}>${opt}</option>`;

                });

                // Client Optic Options

                let clientOpticOptions = `<option value="">Pick an optic</option>`;

                (config.clientOpticOptions[cardType] || []).forEach(opt => {

                    clientOpticOptions += `<option value="${opt}">${opt}</option>`;

                });

                // Channel Options

                let channelOptions = `<option value="">Select Channel</option>`;

                config.channels.forEach(ch => {

                    channelOptions += `<option value="${ch}" ${data.channel === ch ? 'selected' : ''}>${ch}</option>`;

                });

                // Client Optic Rows

                let clientRowsHTML = '';

                const slotRanges = ['C1-C4', 'C5-C8', 'C9-C12', 'C13-C16', 'C17-C20'];

                slotRanges.forEach((range, index) => {

                    clientRowsHTML += `

                        <div class="grid grid-cols-2 gap-4 items-center">

                            <label for="modalHDClientOptic-${index}" class="block text-sm font-medium">Client Optic (${range})</label>

                            <select id="modalHDClientOptic-${index}" class="port-field ${app.getModalFieldClasses()}">

                                <option value="">Pick an optic</option>

                                ${(config.clientOpticOptions[cardType] || []).map(opt =>

                                    `<option value="${opt}" ${hdClientOptics[index] === opt ? 'selected' : ''}>${opt}</option>`

                                ).join('')}

                            </select>

                        </div>

                    `;

                });

                return `

                    <div class="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">

                        <h4 class="text-lg font-semibold text-gray-800 dark:text-white mb-4">Network Port (N)</h4>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">

                            <!-- Network Optic -->

                            <div>

                                <label for="modalNetOptic-0" class="block text-sm font-medium">Network Optic</label>

                                <select id="modalNetOptic-0" class="port-field ${app.getModalFieldClasses()}">

                                    ${netOpticOptions}

                                </select>

                            </div>

                            <!-- Network Optic Slot -->

                            <div>

                                <label for="modalNetSlot-0" class="block text-sm font-medium">Network Optic Slot</label>

                                <input type="text" id="modalNetSlot-0" value="N" disabled class="port-field ${app.getModalFieldClasses(true)}">

                            </div>

                            <!-- Filter Shelf -->

                            <div>

                                <label for="modalFilterShelf-0" class="block text-sm font-medium">Filter Shelf</label>

                                <input type="text" id="modalFilterShelf-0" value="${data.filterShelf || ''}" class="port-field ${app.getModalFieldClasses()}">

                            </div>

                            <!-- Channel -->

                            <div>

                                <label for="modalChannel-0" class="block text-sm font-medium">Channel</label>

                                <select id="modalChannel-0" class="port-field ${app.getModalFieldClasses()}">

                                    ${channelOptions}

                                </select>

                            </div>

                        </div>

                    </div>

                    <div class="p-4 border border-gray-200 dark:border-gray-700 rounded-lg space-y-3">

                         <h4 class="text-lg font-semibold text-gray-800 dark:text-white mb-4">Client Ports</h4>

                         ${clientRowsHTML}

                    </div>

                `;

            },

            getModalFieldClasses: (disabled = false) => {

                let classes = "mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md ";

                if (disabled) {

                    classes += "bg-gray-200 dark:bg-gray-800 text-gray-500 dark:text-gray-400";

                } else {

                    classes += "bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-200";

                }

                return classes;

            },

            // --- Save & SOW Logic ---

            saveSlotConfig: () => {

                const { locationIndex, shelfLetter, slotId, shelfSize } = state.currentModalData;

                if (!locationIndex || !slotId) return;

                const shelfKey = `shelf${shelfLetter}`;

                app.initializeLocationData(locationIndex);

                const shelfNum = state.advancedConfig[locationIndex][shelfKey].shelfNum || 'X';

                const cardType = document.getElementById('modalCardType').value;

                // Handle 2-slot card logic for 7HU/9HU - use clicked slot and slot to the right
                const rules = config.shelfDefinitions[shelfSize];
                let peerSlotId = rules.getPeerSlot ? rules.getPeerSlot(slotId) : null;

                // Base slot data
                let cardSlotBase;
                if ((shelfSize === '7HU' || shelfSize === '9HU') && config.twoSlotCards.includes(cardType) && peerSlotId) {
                    // Format: "Shelf X Slots X,X" for 2-slot cards (clicked slot and slot to the right)
                    const slot1 = parseInt(slotId);
                    const slot2 = parseInt(peerSlotId);
                    cardSlotBase = `Shelf ${shelfNum} Slots ${slot1},${slot2}`;
                } else {
                    cardSlotBase = `Shelf ${shelfNum} Slot ${slotId}`;
                }

                let slotData = {

                    cardType: cardType,

                    cardSlotBase: cardSlotBase,

                    isDecom: document.getElementById('modalDecom').checked,

                    isOpticsOnly: document.getElementById('modalOpticsOnly').checked,

                    optics: []

                };

                // --- Get Optic Data ---

                if (cardType === '10TCE-PCN-16GU+100G') {

                    slotData.numClientOptics = document.getElementById('modalNumClients').value;

                    slotData.clientOptic = document.getElementById('modalClientOptic').value;

                    slotData.optics.push({

                        networkOptic: document.getElementById('modalNetOptic-0').value,

                        networkOpticSlot: document.getElementById('modalNetSlot-0').value,

                        filterShelf: document.getElementById('modalFilterShelf-0').value,

                        channel: document.getElementById('modalChannel-0').value,

                    });

                } else if (cardType === 'MA-B5LT') {

                    slotData.optics.push({

                        networkOptic: document.getElementById('modalNetOptic-0').value,

                        networkOpticSlot: document.getElementById('modalNetSlot-0').value,

                        filterShelf: document.getElementById('modalFilterShelf-0').value,

                        channel: document.getElementById('modalChannel-0').value,

                    });

                    slotData.hdClientOptics = [];

                    for(let i=0; i<5; i++) {

                        slotData.hdClientOptics.push(document.getElementById(`modalHDClientOptic-${i}`).value);

                    }

                } else {

                    const portDefs = config.cardPortDefinitions[cardType] || config.cardPortDefinitions["default"];

                    portDefs.forEach((port, index) => {

                        let portData = {

                            networkOptic: document.getElementById(`modalNetOptic-${index}`).value,

                            networkOpticSlot: document.getElementById(`modalNetSlot-${index}`).value,

                            clientOptic: document.getElementById(`modalClientOptic-${index}`).value,

                            clientOpticSlot: document.getElementById(`modalClientSlot-${index}`).value,

                            filterShelf: document.getElementById(`modalFilterShelf-${index}`).value,

                            channel: document.getElementById(`modalChannel-${index}`).value,

                        };

                        if (cardType === '2TWCC-PCN-2G7U') {

                            portData.transmitType = document.getElementById(`modalTransmitType-${index}`).value;

                        }

                        slotData.optics.push(portData);

                    });

                }

                // Save the data - use the clicked slot

                state.advancedConfig[locationIndex][shelfKey].slots[slotId] = slotData;

                // Handle 2-slot card logic - mark the slot to the right as occupied

                if (peerSlotId && config.twoSlotCards.includes(cardType)) {

                     state.advancedConfig[locationIndex][shelfKey].slots[peerSlotId] = {

                         occupiedBy: slotId

                     };

                }

                app.updateShelfVisuals(locationIndex, shelfLetter);

                app.updateSOW();

                app.closeModal();

            },

            clearSlotConfig: () => {

                const { locationIndex, shelfLetter, slotId, shelfSize } = state.currentModalData;

                if (!locationIndex || !slotId || !shelfLetter) return;

                const shelfKey = `shelf${shelfLetter}`;

                const slotData = (state.advancedConfig[locationIndex]?.[shelfKey]?.slots || {})[slotId];

                const rules = config.shelfDefinitions[shelfSize];

                if (slotData) {

                    if (config.twoSlotCards.includes(slotData.cardType)) {

                        const peerSlotId = rules.getPeerSlot ? rules.getPeerSlot(slotId) : null;

                        if (peerSlotId && state.advancedConfig[locationIndex]?.[shelfKey]?.slots[peerSlotId]) {

                            delete state.advancedConfig[locationIndex][shelfKey].slots[peerSlotId];

                        }

                    }

                    if (slotData.occupiedBy) {

                        const mainCardSlotId = slotData.occupiedBy;

                        if (state.advancedConfig[locationIndex]?.[shelfKey]?.slots[mainCardSlotId]) {

                            delete state.advancedConfig[locationIndex][shelfKey].slots[mainCardSlotId];

                        }

                    }

                    delete state.advancedConfig[locationIndex][shelfKey].slots[slotId];

                }

                app.updateShelfVisuals(locationIndex, shelfLetter);

                app.updateSOW();

                app.closeModal();

            },

            updateSOW: () => {

                let fullSowHTML = '';

                let relevantPathTemplates = new Set();

                const numLocations = parseInt(dom.locationsSelect.value, 10);

                for (let i = 1; i <= numLocations; i++) {

                    const locationData = state.advancedConfig[i];

                    if (!locationData) continue;

                    let cardInstallLines = [];

                    let opticsInstallLines = [];

                    let fiberInstallLines = [];

                    let cardDecomLines = [];

                    let opticsDecomLines = [];

                    let fiberDecomLines = [];

                    const locationCLLI = locationData.clli || `LOCATION ${i}`;

                    let locationSowHTML = `===== ${locationCLLI} =====\n\n`;

                    let hasContentForLocation = false;

                    const shelvesToProcess = [locationData.shelfA, locationData.shelfB].filter(s => s && s.slots);

                    shelvesToProcess.forEach(shelf => {

                        Object.values(shelf.slots).forEach(data => {

                            if (data.occupiedBy) return;

                            if (!data.cardType) return;

                            hasContentForLocation = true;

                            if (config.pathTemplates[data.cardType]) {

                                 config.pathTemplates[data.cardType].forEach(template => relevantPathTemplates.add(template));

                            }

                            // --- Card Install/Decom Line ---

                            if (!data.isOpticsOnly) {

                                (data.isDecom ? cardDecomLines : cardInstallLines).push(`- ${data.cardType} - ${data.cardSlotBase}`);

                            }

                            // --- Optics and Cabling Lines ---

                            if (data.cardType === '10TCE-PCN-16GU+100G') {

                                const portData = data.optics[0];

                                const isOpticComplete = portData.networkOptic && portData.networkOpticSlot && portData.channel && data.clientOptic;

                                if (isOpticComplete) {

                                    const clientSummary = `- ${data.isDecom ? 'Remove' : 'Install'} ${data.numClientOptics}x ${data.clientOptic} in ${data.cardSlotBase} Client ports C1-C${data.numClientOptics}`;

                                    if (data.isDecom) {

                                        opticsDecomLines.push(`- Remove 1x ${portData.networkOptic} in ${data.cardSlotBase} Network Port ${portData.networkOpticSlot}`);

                                        opticsDecomLines.push(clientSummary);

                                        fiberDecomLines.push(`- Remove cabling from ${data.cardSlotBase} Network Port ${portData.networkOpticSlot} to ${portData.filterShelf} - ${portData.channel}`);

                                    } else {

                                        opticsInstallLines.push(`- Install 1x ${portData.networkOptic} in ${data.cardSlotBase} Network Port ${portData.networkOpticSlot} - Tune to ${portData.channel}`);

                                        opticsInstallLines.push(clientSummary);

                                        fiberInstallLines.push(`- Fiber ${data.cardSlotBase}(${data.cardType}) Port ${portData.networkOpticSlot} to ${portData.filterShelf} - ${portData.channel}`);

                                    }

                                }

                            } else if (data.cardType === 'MA-B5LT') {

                                const portData = data.optics[0];

                                const isNetOpticComplete = portData.networkOptic && portData.networkOpticSlot && portData.channel;

                                if (isNetOpticComplete) {

                                     if (data.isDecom) {

                                        opticsDecomLines.push(`- Remove 1x ${portData.networkOptic} in ${data.cardSlotBase} Network Port ${portData.networkOpticSlot}`);

                                        fiberDecomLines.push(`- Remove cabling from ${data.cardSlotBase} Network Port ${portData.networkOpticSlot} to ${portData.filterShelf} - ${portData.channel}`);

                                    } else {

                                        opticsInstallLines.push(`- Install 1x ${portData.networkOptic} in ${data.cardSlotBase} Network Port ${portData.networkOpticSlot} - Tune to ${portData.channel}`);

                                        fiberInstallLines.push(`- Fiber ${data.cardSlotBase}(${data.cardType}) Port ${portData.networkOpticSlot} to ${portData.filterShelf} - ${portData.channel}`);

                                    }

                                }

                                const slotRanges = ['C1-C4', 'C5-C8', 'C9-C12', 'C13-C16', 'C17-C20'];

                                data.hdClientOptics.forEach((optic, j) => {

                                    if(optic) {

                                        (data.isDecom ? opticsDecomLines : opticsInstallLines).push(`- ${data.isDecom ? 'Remove' : 'Install'} 1x ${optic} in ${data.cardSlotBase} Client Port ${slotRanges[j]}`);

                                    }

                                 });

                            } else if (data.optics) {

                                data.optics.forEach(portData => {

                                    const isOpticComplete = portData.networkOptic && portData.networkOpticSlot && portData.channel && portData.clientOptic && portData.clientOpticSlot;

                                    if (isOpticComplete) {

                                        const clientSummary = `- ${data.isDecom ? 'Remove' : 'Install'} 1x ${portData.clientOptic} in ${data.cardSlotBase} Client Port ${portData.clientOpticSlot}`;

                                        if (data.isDecom) {

                                            opticsDecomLines.push(`- Remove 1x ${portData.networkOptic} in ${data.cardSlotBase} Network Port ${portData.networkOpticSlot}`);

                                            opticsDecomLines.push(clientSummary);

                                            fiberDecomLines.push(`- Remove cabling from ${data.cardSlotBase} Network Port ${portData.networkOpticSlot} to ${portData.filterShelf} - ${portData.channel}`);

                                        } else {

                                            if (data.cardType === '2TWCC-PCN-2G7U') {

                                                opticsInstallLines.push(`- Install 1x ${portData.networkOptic} in ${data.cardSlotBase} Network Port ${portData.networkOpticSlot} - Set to ${portData.transmitType}`);

                                            } else {

                                                opticsInstallLines.push(`- Install 1x ${portData.networkOptic} in ${data.cardSlotBase} Network Port ${portData.networkOpticSlot} - Tune to ${portData.channel}`);

                                            }

                                            opticsInstallLines.push(clientSummary);

                                            fiberInstallLines.push(`- Fiber ${data.cardSlotBase}(${data.cardType}) Port ${portData.networkOpticSlot} to ${portData.filterShelf} - ${portData.channel}`);

                                        }

                                    }

                                });

                            }

                        });

                    });

                    // --- Assemble SOW text for THIS location ---

                    let decomBlock = '';

                    if (cardDecomLines.length > 0) decomBlock += `CARD DECOM:\n${cardDecomLines.join('\n')}\n\n`;

                    if (opticsDecomLines.length > 0) decomBlock += `OPTICS REMOVE:\n${opticsDecomLines.join('\n')}\n\n`;

                    if (fiberDecomLines.length > 0) decomBlock += `CABLING REMOVE:\n${fiberDecomLines.join('\n')}\n\n`;

                    let installBlock = '';

                    if (cardInstallLines.length > 0) installBlock += `CARD INSTALL:\n${cardInstallLines.join('\n')}\n\n`;

                    if (opticsInstallLines.length > 0) installBlock += `OPTICS INSTALL:\n${opticsInstallLines.join('\n')}\n\n`;

                    if (fiberInstallLines.length > 0) installBlock += `FIBER CABLING:\n${fiberInstallLines.join('\n')}\n\n`;

                    if (hasContentForLocation) {

                        locationSowHTML += decomBlock;

                        if (decomBlock.length > 0 && installBlock.length > 0) {

                            locationSowHTML += '------------------------------------\n\n';

                        }

                        locationSowHTML += installBlock;

                        if (i < numLocations && (fullSowHTML.length > 0 || decomBlock.length > 0 || installBlock.length > 0)) {

                             locationSowHTML += '\n\n------------------------------------\n\n';

                        }

                        fullSowHTML += locationSowHTML;

                    }

                }

                // Final render

                if (fullSowHTML.trim() !== '') {

                    dom.summaryBlock.innerText = fullSowHTML;

                    dom.templateOutput.classList.remove('hidden');

                } else {

                    dom.templateOutput.classList.add('hidden');

                }

                if (relevantPathTemplates.size > 0) {

                    dom.pathTemplatesContent.innerText = Array.from(relevantPathTemplates).join('\n');

                    dom.pathTemplatesOutput.classList.remove('hidden');

                } else {

                    dom.pathTemplatesOutput.classList.add('hidden');

                }

            },

            // --- BOM Export ---

            exportBOM: () => {

                let bomTally = {};

                let locationHeaders = [];

                const numLocations = parseInt(dom.locationsSelect.value, 10);

                for (let i = 1; i <= numLocations; i++) {

                    const locationData = state.advancedConfig[i];

                    if (!locationData) continue;

                    const locationName = locationData.clli || `Location ${i}`;

                    locationHeaders[i - 1] = locationName;

                    const shelvesToProcess = [locationData.shelfA, locationData.shelfB].filter(s => s && s.slots);

                    shelvesToProcess.forEach(shelf => {

                        Object.values(shelf.slots).forEach(data => {

                            if (data.occupiedBy || data.isDecom) return;

                            if (data.cardType && !data.isOpticsOnly) {

                                app.addPartToTally(bomTally, data.cardType, i, 1);

                            }

                            if (data.cardType === '10TCE-PCN-16GU+100G') {

                                app.addPartToTally(bomTally, data.optics[0].networkOptic, i, 1);

                                app.addPartToTally(bomTally, data.clientOptic, i, parseInt(data.numClientOptics, 10));

                            } else if (data.cardType === 'MA-B5LT') {

                                app.addPartToTally(bomTally, data.optics[0].networkOptic, i, 1);

                                data.hdClientOptics.forEach(optic => app.addPartToTally(bomTally, optic, i, 1));

                            } else if (data.optics) {

                                data.optics.forEach(portData => {

                                    app.addPartToTally(bomTally, portData.networkOptic, i, 1);

                                    app.addPartToTally(bomTally, portData.clientOptic, i, 1);

                                });

                            }

                        });

                    });

                }

                let aoa = [];

                let headerRow = ["Category", "Component Name", "Description", "Part Number", "Lumen SAP#", "Item Price"];

                locationHeaders.forEach(locName => headerRow.push(locName));

                headerRow.push("Total Quantity", "Total Price");

                aoa.push(headerRow);

                let grandTotal = 0;

                const sortedPartKeys = Object.keys(bomTally).sort((a, b) => bomTally[a].part.category.localeCompare(bomTally[b].part.category));

                sortedPartKeys.forEach(partName => {

                    const data = bomTally[partName];

                    let row = [];

                    let totalQty = 0;

                    row.push(data.part.category);

                    row.push(partName);

                    row.push(data.part.description);

                    row.push(data.part.partNumber);

                    row.push(data.part.sap);

                    row.push(data.part.price);

                    for (let i = 1; i <= numLocations; i++) {

                        const qty = data.locations[i] || 0;

                        row.push(qty);

                        totalQty += qty;

                    }

                    const totalPrice = totalQty * data.part.price;

                    grandTotal += totalPrice;

                    row.push(totalQty);

                    row.push(totalPrice);

                    aoa.push(row);

                });

                // --- Footer Rows ---

                let grandTotalRow = new Array(headerRow.length).fill("");

                grandTotalRow[headerRow.length - 2] = "Grand Total:";

                grandTotalRow[headerRow.length - 1] = grandTotal;

                aoa.push(grandTotalRow);

                const taxAndShipping = grandTotal * 0.095;

                let taxRow = new Array(headerRow.length).fill("");

                taxRow[headerRow.length - 2] = "Tax and Shipping (9.5%):";

                taxRow[headerRow.length - 1] = taxAndShipping;

                aoa.push(taxRow);

                const finalTotal = grandTotal + taxAndShipping;

                let finalTotalRow = new Array(headerRow.length).fill("");

                finalTotalRow[headerRow.length - 2] = "FINAL TOTAL:";

                finalTotalRow[headerRow.length - 1] = finalTotal;

                aoa.push(finalTotalRow);

                const ws = XLSX.utils.aoa_to_sheet(aoa);

                const colWidths = [

                    { wch: 15 }, { wch: 45 }, { wch: 45 }, { wch: 20 }, { wch: 15 }, { wch: 12 }

                ];

                locationHeaders.forEach(h => colWidths.push({ wch: Math.max(10, h.length + 2) }));

                colWidths.push({ wch: 12 }, { wch: 12 });

                ws['!cols'] = colWidths;

                const priceCol = XLSX.utils.encode_col(5);

                const totalPriceCol = XLSX.utils.encode_col(headerRow.length - 1);

                for (let i = 2; i <= aoa.length; i++) { // Start from row 2 (1-indexed)

                    const priceCell = priceCol + i;

                    if (ws[priceCell]) ws[priceCell].z = "$#,##0.00";

                    const totalPriceCell = totalPriceCol + i;

                    if (ws[totalPriceCell] && typeof ws[totalPriceCell].v === 'number') { // Check if it's a number cell

                         ws[totalPriceCell].z = "$#,##0.00";

                    }

                }

                const wb = XLSX.utils.book_new();

                XLSX.utils.book_append_sheet(wb, ws, "BOM Summary");

                XLSX.writeFile(wb, "BOM_Summary.xlsx");

            },

            addPartToTally: (tally, partName, locationIndex, qty) => {

                if (!partName || qty === 0 || isNaN(qty)) return;

                if (!tally[partName]) {

                    const partInfo = config.bomDatabase[partName] || {

                        category: "Unknown",

                        description: `Part not in DB: ${partName}`,

                        partNumber: "TBD", sap: "TBD", price: 0.00

                    };

                    tally[partName] = {

                        part: partInfo,

                        componentName: partName,

                        locations: {}

                    };

                }

                if (!tally[partName].locations[locationIndex]) {

                    tally[partName].locations[locationIndex] = 0;

                }

                tally[partName].locations[locationIndex] += qty;

            }

        };

        // --- Initial Load ---

        window.addEventListener('load', app.init);
