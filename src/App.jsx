import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ChangelogModal from './components/ChangelogModal';
import LocationForm from './components/LocationForm';
import SOWOutput from './components/SOWOutput';
import { exportBOM } from './utils/bomExport';
import { generateSOW } from './utils/sowGenerator';

const defaultLocationData = {
  clli: '',
  shelfA: { shelfNum: '', size: '', slots: {} },
  shelfB: { shelfNum: '', size: '', slots: {} },
  secondShelf: false
};

function App() {
  const [numLocations, setNumLocations] = useState(1);
  const [locations, setLocations] = useState({ '1': { ...defaultLocationData } });
  const [isChangelogOpen, setIsChangelogOpen] = useState(false);

  // When numLocations changes, ensure we have data for all locations up to that number
  useEffect(() => {
    setLocations(prev => {
      const next = { ...prev };
      let changed = false;
      for (let i = 1; i <= numLocations; i++) {
        if (!next[i.toString()]) {
          next[i.toString()] = { ...defaultLocationData };
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [numLocations]);

  const handleClearConfig = () => {
    if (confirm("Are you sure you want to clear all configurations? This will reset the page to its default state.")) {
      window.location.reload();
    }
  };

  const handleUpdateLocation = (index, newData) => {
    setLocations(prev => ({
      ...prev,
      [index]: newData
    }));
  };

  const handleExportBOM = () => {
    exportBOM(locations);
  };

  const { sow, templates } = generateSOW(locations);

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <Header />

      <div className="card mb-8 space-y-8">

        {/* Global Controls */}
        <div className="flex flex-col md:flex-row md:items-end space-y-4 md:space-y-0 md:space-x-4 border-b border-border pb-6">
          <div>
            <label htmlFor="numLocations" className="block text-sm font-semibold text-brand-secondary mb-2">Number of Locations</label>
            <select
              id="numLocations"
              value={numLocations}
              onChange={(e) => setNumLocations(parseInt(e.target.value))}
              className="mt-1 block w-full md:w-48 form-input"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                <option key={num} value={num} className="text-gray-900">{num} Location{num > 1 ? 's' : ''}</option>
              ))}
            </select>
          </div>

          <div className="flex-1"></div>

          <div>
            <button
              onClick={handleExportBOM}
              className="w-full md:w-auto px-4 py-2 text-sm font-semibold text-white bg-brand-primary rounded-md shadow-sm hover:bg-opacity-90 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary focus:ring-offset-surface"
            >
              Export BOM (.xlsx)
            </button>
          </div>

          <div>
            <button
              type="button"
              onClick={handleClearConfig}
              className="w-full md:w-auto px-4 py-2 text-sm font-semibold text-white bg-brand-warning rounded-md shadow-sm hover:bg-opacity-90 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-warning focus:ring-offset-surface"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Location Forms Loop */}
        <div className="space-y-10">
          {Array.from({ length: numLocations }).map((_, i) => {
            const locationIndex = (i + 1).toString();
            const locationData = locations[locationIndex] || defaultLocationData;

            return (
              <div key={locationIndex} className="relative">
                <div className="absolute -left-4 -top-4 w-8 h-8 flex items-center justify-center bg-brand-secondary text-white font-bold rounded-full shadow-lg z-10">
                  {locationIndex}
                </div>
                <div className="pl-4 pt-2 border-l-2 border-border/50">
                  <h3 className="text-lg font-bold text-brand-secondary mb-4 uppercase tracking-wider pl-2">
                    Location {locationIndex} Configuration
                  </h3>
                  <LocationForm
                    index={locationIndex}
                    data={locationData}
                    onUpdate={(newData) => handleUpdateLocation(locationIndex, newData)}
                  />
                </div>
              </div>
            );
          })}
        </div>

      </div>

      <SOWOutput sow={sow} templates={templates} />

      <Footer onOpenChangelog={() => setIsChangelogOpen(true)} />
      <ChangelogModal isOpen={isChangelogOpen} onClose={() => setIsChangelogOpen(false)} />
    </div>
  );
}

export default App;
