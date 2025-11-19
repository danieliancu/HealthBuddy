import React from 'react';
import { NavLink } from 'react-router-dom';
import { Stethoscope } from './icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-100 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex justify-center md:order-2 space-x-6">
            <NavLink to="#" className="text-on-surface-secondary hover:text-on-surface">Contact</NavLink>
            <NavLink to="#" className="text-on-surface-secondary hover:text-on-surface">Despre</NavLink>
            <NavLink to="#" className="text-on-surface-secondary hover:text-on-surface">Termeni</NavLink>
          </div>
          <div className="mt-8 md:mt-0 md:order-1">
            <div className="flex items-center justify-center gap-2 text-on-surface-secondary">
              <Stethoscope className="w-6 h-6" />
              <p className="text-center text-base">
                &copy; {new Date().getFullYear()} HealthBuddy. Toate drepturile rezervate.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;