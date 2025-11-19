import React from 'react';
import { NavLink } from 'react-router-dom';
import { devices } from '../data/devicesData';

interface DeviceCardProps {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
}

const DeviceCard: React.FC<DeviceCardProps> = ({ id, name, description, imageUrl }) => {
  return (
    <div className="bg-surface rounded-lg shadow-md overflow-hidden flex flex-col transition-transform transform hover:scale-105">
      <img className="h-48 w-full object-cover" src={imageUrl} alt={name} />
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-lg font-semibold text-on-surface">{name}</h3>
        <p className="mt-2 text-base text-on-surface-secondary flex-grow">{description}</p>
        <NavLink 
            to={`/devices/${id}`}
            className="mt-4 text-center text-sm font-medium py-2 px-4 rounded-md border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 text-on-surface-secondary transition-colors w-full"
        >
          Află mai multe
        </NavLink>
      </div>
    </div>
  );
};

const DevicesPage: React.FC = () => {
  return (
    <div className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-on-surface sm:text-5xl">Dispozitive Compatibile</h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-on-surface-secondary">
            Conectează-ți dispozitivele preferate pentru o monitorizare automată și fără efort.
          </p>
        </div>
        
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {devices.map((device) => (
            <DeviceCard key={device.id} {...device} />
          ))}
        </div>

        <div className="mt-16 text-center">
            <button className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-light transition-colors duration-200">
                Vino cu dispozitivul tău
            </button>
            <p className="mt-4 text-sm text-on-surface-secondary">
                Verifică dacă dispozitivul tău este deja compatibil cu platforma noastră.
            </p>
        </div>
      </div>
    </div>
  );
};

export default DevicesPage;