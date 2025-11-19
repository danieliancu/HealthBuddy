import React from 'react';
import { useParams, NavLink } from 'react-router-dom';
import { devices } from '../data/devicesData';
import { CheckCircle } from '../components/icons';

const DeviceDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const device = devices.find(d => d.id === id);

  if (!device) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold">Dispozitivul nu a fost găsit</h1>
        <NavLink to="/devices" className="text-primary hover:underline mt-4 inline-block">Înapoi la dispozitive</NavLink>
      </div>
    );
  }

  return (
    <div className="bg-background py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Image Gallery */}
          <div className="flex items-center justify-center bg-surface rounded-lg p-8 shadow-sm sticky top-24">
            <img src={device.imageUrl} alt={device.name} className="max-h-80 object-contain" />
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-3xl font-extrabold text-on-surface sm:text-4xl">{device.name}</h1>
            <div className="mt-4">
              <p className="text-3xl text-on-surface">{device.price}</p>
            </div>
            <div className="mt-6">
              <h3 className="sr-only">Description</h3>
              <div className="text-base text-on-surface-secondary space-y-6" dangerouslySetInnerHTML={{ __html: device.details }}></div>
            </div>
            
            <div className="mt-6 flex items-center">
                <CheckCircle className="flex-shrink-0 w-5 h-5 text-green-500" />
                <p className="ml-2 text-sm text-on-surface-secondary">În stoc și gata de livrare</p>
            </div>

            <div className="mt-10">
              <button
                type="submit"
                className="w-full bg-primary border border-transparent rounded-md py-3 px-8 flex items-center justify-center text-base font-medium text-white hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-light"
              >
                Adaugă în coș
              </button>
            </div>
             {/* Specs Section */}
            <div className="mt-12">
                <h2 className="text-2xl font-bold text-on-surface">Specificații tehnice</h2>
                <div className="mt-6 bg-surface rounded-lg shadow-sm overflow-hidden">
                    <dl className="divide-y divide-slate-200 dark:divide-slate-700">
                        {Object.entries(device.specs).map(([key, value]) => (
                            <div key={key} className="px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                                <dt className="text-sm font-medium text-on-surface-secondary">{key}</dt>
                                <dd className="mt-1 text-sm text-on-surface sm:mt-0 sm:col-span-2">{value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeviceDetailPage;