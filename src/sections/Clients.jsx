import React from 'react';
import './Clients.css';
import { Building2, BriefcaseBusiness, Store, Hotel, Factory, Landmark } from 'lucide-react';

const clients = [
  { name: 'TechCorp', icon: <Building2 size={32} /> },
  { name: 'GlobalBiz', icon: <BriefcaseBusiness size={32} /> },
  { name: 'RetailPro', icon: <Store size={32} /> },
  { name: 'LuxHotel', icon: <Hotel size={32} /> },
  { name: 'ManuFact', icon: <Factory size={32} /> },
  { name: 'FinTrust', icon: <Landmark size={32} /> },
];

const Clients = () => {
  return (
    <div className="clients-section">
      <div className="container">
        <p className="clients-heading">Trusted by many Businesses</p>
        <div className="clients-marquee">
          <div className="clients-track">
            {/* Double the array for seamless scrolling */}
            {[...clients, ...clients].map((client, idx) => (
              <div key={idx} className="client-logo">
                {client.icon}
                <span>{client.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Clients;
