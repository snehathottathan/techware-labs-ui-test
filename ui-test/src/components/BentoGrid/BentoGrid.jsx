/**
 * BentoGri Component
 * @author Sneha T
 */
import React from 'react';
import './BentoGrid.scss';

// Mock data for the logo grid items
const logos = [
  { id: 1, name: 'LOGOIPSUM', style: 'item-1' },
  { id: 2, name: 'Logoipsum', style: 'item-2' },
  { id: 3, name: 'LOGOSUM PLUS', style: 'item-3' },
  { id: 4, name: 'IPSUM', style: 'item-4' },
  { id: 5, name: 'Logoipsum', style: 'item-5' },
];

const BentoGrid = () => {
  return (
    <section className="bento-grid-section">
      <div className="bento-grid">
        {logos.map(logo => (
          <div key={logo.id} className={`bento-grid__item ${logo.style}`}>
            {/* Logo Placeholder - In a real app, this would be an <img /> or <svg /> */}
            <div className="bento-grid__logo">
                <svg viewBox="0 0 100 100" className="logo-svg">
                    {/* Simplified SVG representation based on design */}
                    {logo.id === 1 && <rect x="10" y="10" width="80" height="20" fill="#9013FE"/>}
                    {logo.id === 2 && <circle cx="50" cy="50" r="40" stroke="#fff" fill="none" strokeWidth="5"/>}
                    {logo.id === 3 && <path d="M10 50 L90 50 L50 90 Z" fill="#fff"/>}
                    {logo.id === 4 && <text x="50" y="50" fontSize="20" fill="#fff" textAnchor="middle" dominantBaseline="middle">Ipsum</text>}
                    {logo.id === 5 && <rect x="20" y="20" width="60" height="60" fill="#777"/>}
                </svg>
            </div>
            <p className="bento-grid__name">{logo.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BentoGrid;