import React from 'react';
import ThemeToggle from './ThemeToggle';

const links = [
    { label: "R7 Power", url: "http://gtoetools-prod/r7_power/" },
    { label: "R7 Wiki LLD", url: "https://wiki.level3.com/wiki/ADVA_FSP_3000R7_Low_Level_Design" },
    { label: "n3d", url: "https://n3d/" },
    { label: "Pro 2.0", url: "https://pro2ui-prod.rke-ddc-prod.corp.intranet/#/home" },
    { label: "Latest R7 BOM", url: "https://centurylink.sharepoint.com/sites/NAOMetroCoreSharePoint/Configurators/Forms/AllItems.aspx?viewpath=%2Fsites%2FNAOMetroCoreSharePoint%2FConfigurators%2FForms%2FAllItems%2Easpx" },
    { label: "Encrypted Waves Wiki", url: "https://wiki.lumen.com/wiki/Encrypted_Wave" },
    { label: "Protected Waves Wiki", url: "https://wiki.lumen.com/wiki/Protected_Waves" },
    { label: "HD Shelf/Cards PPT", url: "https://centurylink.sharepoint.com/sites/NAOMetroCoreSharePoint/Equipment%20Documents/ADVA%20R7/Training%20information/Adtran%20HD%20Shelf%20Planning%20Tool%20Training.pptx?d=w3eedc7164476423e9617fb3696a80905" },
    { label: "Netbuild Framer", url: "https://cdbinext.corp.intranet/login" },
    { label: "Inv Portal", url: "http://invportal/Inventory/#home" },
    { label: "Supra Search", url: "https://suprasearch.corp.intranet/" },
];

export default function Header() {
    return (
        <>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 bg-surface dark:bg-brand-dark p-6 rounded-lg border-b-4 border-brand-primary shadow-lg transition-colors">
                <div className="flex-1">
                    <div className="flex items-center space-x-4">
                        <h1 className="text-3xl font-bold text-text-main dark:text-white tracking-tight uppercase">
                            R7 Card Augment SOW Generator
                        </h1>
                    </div>

                    <p className="mt-2 text-sm text-text-dim dark:text-gray-300">
                        Configure cards and shelves to generate SOW and BOM documentation.
                    </p>
                    <div className="mt-3 flex items-center justify-between max-w-2xl">
                        <p className="text-xs text-brand-primary font-semibold bg-surface-dim dark:bg-white/5 inline-block px-2 py-1 rounded border border-brand-primary/30">
                            NOTE: Select Card Type to initialize available optics.
                        </p>
                    </div>
                </div>

                <div className="flex items-center space-x-6 mt-4 md:mt-0">
                    <ThemeToggle />
                    <div className="text-5xl font-bold text-brand-primary select-none pointer-events-none uppercase hidden md:block">
                        R7
                    </div>
                </div>
            </div>

            <div className="my-6">
                <div className="flex flex-wrap justify-center gap-4">
                    {links.map((link, idx) => (
                        <a
                            key={idx}
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3 py-1.5 text-xs font-medium text-brand-link bg-surface dark:bg-brand-dark/50 border border-brand-link/30 rounded hover:bg-brand-link hover:text-white transition-all duration-200 shadow-sm"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            </div>
        </>
    );
}
