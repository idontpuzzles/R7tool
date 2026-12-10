import React from 'react';
import ThemeToggle from './ThemeToggle';

const links = [
    { label: "📚 User Guide", url: "user-guide.html" },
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
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 bg-surface p-6 rounded-lg border-b-4 border-brand-primary shadow-xl transition-colors animate-slide-down">
                <div className="flex-1">
                    <div className="flex items-center space-x-4">
                        <h1 className="text-3xl font-bold text-text-main tracking-tight uppercase text-gradient-animate relative z-10">
                            R7 Shelf &amp; Card SOW Generator
                        </h1>
                    </div>

                    <p className="mt-2 text-sm text-text-dim">
                        Configure cards and shelves to generate SOW and BOM documentation.
                    </p>

                </div>

                <div className="flex items-center space-x-4 mt-4 md:mt-0">
                    <a
                        href="user-guide.html"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center px-4 py-2 text-sm font-bold text-white bg-[#FB8429] rounded-full shadow-lg hover:bg-[#F95E4A] hover:scale-105 transition-all duration-200 transform"
                        title="Open User Guide"
                    >
                        📚 Guide
                    </a>
                    <ThemeToggle />
                    <div className="text-5xl font-bold text-brand-primary dark:text-[#F95E4A] select-none pointer-events-none uppercase hidden md:block text-gradient-animate">
                        R7
                    </div>
                </div>
            </div>

            <div className="my-6">
                <div className="flex flex-wrap justify-center gap-4">
                    {links.filter(l => l.label !== "📚 User Guide").map((link, idx) => (
                        <a
                            key={idx}
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3 py-1.5 text-xs font-medium bg-brand-link text-white border border-brand-link rounded hover:bg-white hover:text-brand-link dark:hover:bg-black transition-all duration-200 shadow-sm"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            </div>
        </>
    );
}
