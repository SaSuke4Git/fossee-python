import React, { useState } from 'react';

const regions = [
  { id: 'north', name: 'North India', workshops: 45, cx: 150, cy: 80, r: 45, color: '#3b82f6' }, // brand-500
  { id: 'west', name: 'West India', workshops: 62, cx: 80, cy: 180, r: 55, color: '#2563eb' },  // brand-600
  { id: 'central', name: 'Central India', workshops: 38, cx: 160, cy: 200, r: 40, color: '#60a5fa' }, // blue-400
  { id: 'east', name: 'East India', workshops: 29, cx: 250, cy: 190, r: 35, color: '#93c5fd' }, // blue-300
  { id: 'south', name: 'South India', workshops: 88, cx: 140, cy: 300, r: 60, color: '#1e3a8a' }, // brand-900
];

const IndiaMap = () => {
  const [activeRegion, setActiveRegion] = useState(null);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 lg:p-8 flex flex-col items-center justify-center min-h-[400px]">
      <div className="text-left w-full mb-6">
        <h3 className="text-xl font-bold text-gray-900">Workshops Across India</h3>
        <p className="text-sm text-gray-500">Tap regions to view workshop counts.</p>
      </div>

      <div className="relative w-full max-w-[320px] aspect-[4/5] mx-auto bg-gray-50/50 rounded-xl overflow-hidden border border-gray-50">
        <svg viewBox="0 0 320 400" className="w-full h-full drop-shadow-md">
          {/* Abstracted India Map Connections */}
          <path 
            d="M150,80 L80,180 L140,300 L250,190 L160,200 Z" 
            fill="none" 
            stroke="#e5e7eb" 
            strokeWidth="3" 
            strokeLinejoin="round" 
            strokeDasharray="4 4" 
          />
          
          {regions.map((region) => (
            <g
              key={region.id}
              onClick={() => setActiveRegion(region)}
              className="cursor-pointer transition-transform duration-300 hover:-translate-y-1"
              role="button"
              tabIndex={0}
              aria-label={`${region.name}: ${region.workshops} workshops`}
              onKeyDown={(e) => e.key === 'Enter' && setActiveRegion(region)}
            >
              <circle
                cx={region.cx}
                cy={region.cy}
                r={region.r}
                fill={region.color}
                opacity={activeRegion?.id === region.id ? 1 : 0.8}
                className="transition-opacity duration-300"
              />
              <text 
                x={region.cx} 
                y={region.cy} 
                textAnchor="middle" 
                alignmentBaseline="middle"
                fill="#ffffff"
                className="font-bold text-sm pointer-events-none"
              >
                {region.workshops}
              </text>
            </g>
          ))}
        </svg>

        {activeRegion && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-4 py-2 rounded-lg shadow-xl text-sm font-medium whitespace-nowrap animate-in fade-in slide-in-from-bottom-2">
            {activeRegion.name}: <span className="font-bold text-brand-400">{activeRegion.workshops}</span> workshops
          </div>
        )}
      </div>

      {/* Screen Reader Only fallback */}
      <table className="sr-only">
        <caption>Workshops across Indian Regions</caption>
        <thead>
          <tr>
             <th scope="col">Region</th>
             <th scope="col">Count</th>
          </tr>
        </thead>
        <tbody>
          {regions.map((r) => (
            <tr key={r.id}>
              <td>{r.name}</td>
              <td>{r.workshops}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default IndiaMap;
