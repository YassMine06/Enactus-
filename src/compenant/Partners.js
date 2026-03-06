import React from 'react';
import './Partners.css';

const partners = [
  '/images/partenaires/eerchad.png',
  '/images/partenaires/fsbm.png',
  '/images/partenaires/imitech.png',
  '/images/partenaires/injaz.png',
  '/images/partenaires/pe2i.png',
  '/images/partenaires/pie.png',
];

const Partners = () => {
  return (
    <div className="partners-section">
      <h2 className="partners-title">Nos Partenaires</h2>
      <div className="partners-marquee">
        <div className="marquee-content">
          {partners.concat(partners).map((logo, index) => (
            <div className="partner-logo" key={index}>
              <img src={logo} alt={`Logo partenaire ${index}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Partners;
