import React from 'react';
import { Cpu } from 'lucide-react';
import { trustItems } from '../data/profileData';
import './Clients.css';

const Clients = () => {
  return (
    <section className="clients-section" aria-label="Organizations and domains">
      <div className="container">
        <p className="clients-heading mono">Experience across enterprise teams &amp; domains</p>
        <div className="clients-grid">
          {trustItems.map((item) => (
            <div key={item.name} className="client-chip">
              {item.logo ? (
                <span className="client-logo-tile">
                  <img
                    src={item.logo}
                    alt={`${item.name} logo`}
                    loading="lazy"
                    className="client-logo-img"
                  />
                </span>
              ) : (
                <span className="client-icon-tile" aria-hidden="true">
                  <Cpu size={15} />
                </span>
              )}
              <div className="client-meta">
                <span className="client-name">{item.name}</span>
                <span className="client-detail mono">{item.detail}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
