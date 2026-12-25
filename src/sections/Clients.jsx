import React from 'react';
import { Building2 } from 'lucide-react';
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
              <Building2 size={16} className="client-chip-icon" aria-hidden="true" />
              <div>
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
