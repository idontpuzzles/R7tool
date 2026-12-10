import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ChangelogModal from './components/ChangelogModal';
import LocationForm from './components/LocationForm';
import SOWOutput from './components/SOWOutput';
import BOMSummary from './components/BOMSummary';
import { exportBOM, tallyBOM } from './utils/bomExport';
import { loadExternalBom, getBomDatabase } from './utils/bomLoader';
import { generateSOW } from './utils/sowGenerator';
import { normalizeLoadedConfig } from './data/r7Data';

const createDefaultLocationData = () => ({
  clli: '',
  numShelves: 1,
  oscEnabled: false,
  oscPaths: 1,
  shelves: {
    '1': { shelfNum: '', size: '', isNewShelf: false, slots: {} }
  }
});

function App() {
  const [numLocations, setNumLocations] = useState(1);
  const [locations, setLocations] = useState(() => ({ '1': createDefaultLocationData() }));
  const [isChangelogOpen, setIsChangelogOpen] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [netbuildNum, setNetbuildNum] = useState('');
  const [bomDatabase, setBomDatabase] = useState(null);
  const [includeTax, setIncludeTax] = useState(true);

  // Load external BOM on startup
  useEffect(() => {
    loadExternalBom()
      .then(bom => {
        setBomDatabase(bom);
      })
      .catch(() => {
        setBomDatabase(getBomDatabase());
      });
  }, []);

  const handleNumLocationsChange = (e) => {
    const num = parseInt(e.target.value, 10);
    setNumLocations(num);
    setLocations(prev => {
      const next = { ...prev };
      let changed = false;
      for (let i = 1; i <= num; i++) {
        if (!next[i.toString()]) {
          next[i.toString()] = createDefaultLocationData();
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  };

  const handleClearConfig = () => {
    setShowClearConfirm(true);
  };

  const confirmClear = () => {
    window.location.reload();
  };

  const handleUpdateLocation = (index, newData) => {
    setLocations(prev => ({
      ...prev,
      [index]: newData
    }));
  };

  const bomSummary = tallyBOM(locations, bomDatabase, numLocations);

  const handleExportBOM = () => {
    if (bomSummary.blockingNotices.length > 0) {
      alert(
        `Cannot export BOM until blocking issues are resolved:\n\n${bomSummary.blockingNotices.map(n => `• ${n}`).join('\n')}`
      );
      return;
    }

    // Validate required fields and review notices before export
    const missingItems = [];

    if (!netbuildNum || !netbuildNum.trim()) {
      missingItems.push('• Netbuild # (global)');
    }

    for (let locNum = 1; locNum <= numLocations; locNum++) {
      const locData = locations[locNum.toString()] || createDefaultLocationData();

      if (!locData.clli || !locData.clli.trim()) {
        missingItems.push(`• Location ${locNum}: CLLI`);
      }

      const numShelves = locData.numShelves || 1;
      for (let i = 1; i <= numShelves; i++) {
        const shelfId = i.toString();
        const shelf = locData.shelves?.[shelfId];

        if (!shelf?.shelfNum || !shelf.shelfNum.trim()) {
          missingItems.push(`• Location ${locNum}, Shelf ${i}: Shelf #`);
        }
        if (!shelf?.size) {
          missingItems.push(`• Location ${locNum}, Shelf ${i}: Shelf Size`);
        }
      }
    }

    const promptSections = [];
    if (missingItems.length > 0) {
      promptSections.push(`The following fields are missing:\n${missingItems.join('\n')}`);
    }
    if (bomSummary.reviewNotices.length > 0) {
      promptSections.push(
        `The following engineering/commercial items require review:\n${bomSummary.reviewNotices.map(n => `• ${n}`).join('\n')}`
      );
    }

    if (promptSections.length > 0) {
      const proceed = window.confirm(`${promptSections.join('\n\n')}\n\nDo you want to export anyway?`);
      if (!proceed) return;
    }

    exportBOM(locations, netbuildNum, bomDatabase, numLocations, { includeTax });
  };

  const { sow, templates, locationOutputs } = generateSOW(locations, numLocations);

  // Save active configuration to JSON file
  const handleSaveConfig = () => {
    const activeLocations = {};
    for (let locNum = 1; locNum <= numLocations; locNum++) {
      const locKey = locNum.toString();
      const locData = locations[locKey] || createDefaultLocationData();
      const numShelves = locData.numShelves || 1;
      const activeShelves = {};
      for (let s = 1; s <= numShelves; s++) {
        const shelfKey = s.toString();
        if (locData.shelves?.[shelfKey]) {
          activeShelves[shelfKey] = locData.shelves[shelfKey];
        }
      }
      activeLocations[locKey] = {
        ...locData,
        numShelves,
        shelves: activeShelves
      };
    }

    const config = {
      version: 2, // For future compatibility
      timestamp: new Date().toISOString(),
      netbuildNum,
      numLocations,
      locations: activeLocations
    };

    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const cllis = Object.values(activeLocations)
      .map(loc => loc.clli?.trim())
      .filter(Boolean);
    const filename = cllis.length > 0
      ? `R7_Config_${cllis.join('_')}.json`
      : `R7_Config_${new Date().toISOString().slice(0, 10)}.json`;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Load configuration from JSON file
  const handleLoadConfig = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const rawConfig = JSON.parse(event.target.result);

        if (!rawConfig.locations || typeof rawConfig.numLocations !== 'number') {
          alert('Invalid configuration file format.');
          return;
        }

        const normalized = normalizeLoadedConfig(rawConfig);
        const loadedLocations = { ...normalized.locations };
        for (let i = 1; i <= normalized.numLocations; i++) {
          if (!loadedLocations[i.toString()]) {
            loadedLocations[i.toString()] = createDefaultLocationData();
          }
        }

        setNetbuildNum(normalized.netbuildNum || '');
        setNumLocations(normalized.numLocations);
        setLocations(loadedLocations);

        alert(`Configuration loaded successfully!${normalized.timestamp ? `\n(Saved: ${new Date(normalized.timestamp).toLocaleString()})` : ''}`);
      } catch (err) {
        console.error('Failed to parse config:', err);
        alert('Failed to load configuration. Please check the file format.');
      }
    };
    reader.readAsText(file);

    // Reset the input so the same file can be loaded again
    e.target.value = '';
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <Header />

      <div className="card mb-8 space-y-8">

        {/* Global Controls */}
        <div className="flex flex-col md:flex-row md:items-end space-y-4 md:space-y-0 md:space-x-4 border-b border-border pb-6 animate-slide-up delay-100">
          <div>
            <label htmlFor="numLocations" className="block text-sm font-semibold text-text-main mb-2">Number of Locations</label>
            <select
              id="numLocations"
              value={numLocations}
              onChange={handleNumLocationsChange}
              className="mt-1 block w-full md:w-48 form-input"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                <option key={num} value={num} className="text-gray-900">{num} Location{num > 1 ? 's' : ''}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="netbuildNum" className="block text-sm font-semibold text-text-main mb-2">Netbuild #</label>
            <input
              id="netbuildNum"
              type="text"
              value={netbuildNum}
              onChange={(e) => setNetbuildNum(e.target.value)}
              placeholder="**INSERT NETBUILD #**"
              className="mt-1 block w-full md:w-48 form-input"
            />
          </div>

          <div className="flex-1"></div>

          {/* Save/Load Config */}
          <div className="flex gap-2">
            <button
              onClick={handleSaveConfig}
              className="w-full md:w-auto btn-secondary"
              title="Save current configuration to file"
            >
              💾 Save
            </button>
            <label
              className="w-full md:w-auto btn-secondary cursor-pointer"
              title="Load configuration from file"
            >
              📂 Load
              <input
                type="file"
                accept=".json"
                onChange={handleLoadConfig}
                className="hidden"
              />
            </label>
          </div>

          <div>
            <button
              onClick={handleExportBOM}
              className="w-full md:w-auto btn-primary"
            >
              Export BOM (.xlsx)
            </button>
          </div>

          <div>
            <button
              type="button"
              onClick={handleClearConfig}
              className="w-full md:w-auto btn-secondary border-red-500 bg-red-500 hover:bg-red-600 hover:border-red-600 text-white"
            >
              Clear
            </button>
          </div>


        </div>

        {/* Location Forms Loop */}
        <div className="space-y-0">
          {Array.from({ length: numLocations }).map((_, i) => {
            const locationIndex = (i + 1).toString();
            const locationData = locations[locationIndex] || createDefaultLocationData();

            return (
              <div
                key={locationIndex}
                className="animate-slide-up"
                style={{ animationDelay: `${(i + 2) * 150}ms` }}
              >
                {/* Divider between locations (not before first) */}
                {i > 0 && (
                  <div className="flex justify-center my-10">
                    <div className="w-4/5 h-1 bg-border rounded-full"></div>
                  </div>
                )}
                <div className="relative">
                  <div className="absolute -left-4 -top-4 w-8 h-8 flex items-center justify-center bg-brand-secondary text-white font-bold rounded-full shadow-lg z-10">
                    {locationIndex}
                  </div>
                  <div className="pl-4 pt-2 border-l-2 border-border/50">
                    <h3 className="text-lg font-bold text-text-main mb-4 uppercase tracking-wider pl-2">
                      Location {locationIndex} Configuration
                    </h3>
                    <LocationForm
                      index={locationIndex}
                      data={locationData}
                      mirrorSourceData={parseInt(locationIndex, 10) > 1 ? locations['1'] : null}
                      bomDatabase={bomDatabase}
                      onUpdate={(newData) => handleUpdateLocation(locationIndex, newData)}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div >

      <div className="animate-fade-in delay-500">
        <SOWOutput sow={sow} templates={templates} locationOutputs={locationOutputs} />
        <BOMSummary
          bomSummary={bomSummary}
          includeTax={includeTax}
          onToggleTax={setIncludeTax}
          onExportBOM={handleExportBOM}
        />
      </div>

      <Footer onOpenChangelog={() => setIsChangelogOpen(true)} />
      <ChangelogModal isOpen={isChangelogOpen} onClose={() => setIsChangelogOpen(false)} />

      {/* Clear Confirmation Modal */}
      {
        showClearConfirm && (
          <div className="fixed inset-0 z-50 overflow-y-auto" aria-modal="true" role="dialog">
            <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center">
              <div className="fixed inset-0 bg-black/75 transition-opacity" onClick={() => setShowClearConfirm(false)}></div>
              <div className="relative inline-block bg-surface rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:max-w-lg sm:w-full border border-gray-600 p-6">
                <h3 className="text-lg font-bold text-text-main mb-4">Clear All Configurations?</h3>
                <p className="text-text-dim mb-6">This will reset the page to its default state. All entered data will be lost.</p>
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setShowClearConfirm(false)}
                    className="px-4 py-2 text-sm font-semibold text-text-dim bg-transparent border border-gray-600 rounded-md hover:bg-surface-dim transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmClear}
                    className="px-4 py-2 text-sm font-semibold text-white bg-brand-warning rounded-md hover:bg-opacity-90 transition-colors"
                  >
                    Clear Everything
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
      }
    </div >
  );
}

export default App;
