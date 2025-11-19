import React from 'react';
import { HeartPulse, Scale, BedDouble, Droplets, BrainCircuit, Activity } from '../components/icons';

const ProfilePage: React.FC = () => {
  const user = {
    name: 'Alex Popescu',
    sex: 'Masculin',
    age: '34 ani',
    avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
  };

  const recentValues = [
    { name: 'Tensiune', value: '125/85 mmHg', icon: <HeartPulse className="w-6 h-6 text-red-500" /> },
    { name: 'Greutate', value: '75.3 kg', icon: <Scale className="w-6 h-6 text-green-500" /> },
    { name: 'Somn (medie)', value: '7h 30m', icon: <BedDouble className="w-6 h-6 text-indigo-500" /> },
    { name: 'Glicemie', value: '95 mg/dL', icon: <Droplets className="w-6 h-6 text-amber-500" /> },
    { name: 'Nivel Stres', value: '4 / 10', icon: <BrainCircuit className="w-6 h-6 text-purple-500" /> },
    { name: 'Pași', value: '8,210', icon: <Activity className="w-6 h-6 text-blue-500" /> },
  ];

  const medicalConditions = [
    { id: 'hbp', label: 'Hipertensiune arterială' },
    { id: 'diabetes', label: 'Diabet' },
    { id: 'asthma', label: 'Astm' },
    { id: 'none', label: 'Niciuna' },
  ];

  return (
    <div className="bg-slate-50 dark:bg-background min-h-full py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-on-surface mb-8">Profilul meu</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-8">
            {/* User Card */}
            <div className="bg-surface rounded-lg shadow-md p-6 text-center">
              <img
                className="h-32 w-32 rounded-full object-cover ring-4 ring-primary-light mx-auto"
                src={user.avatarUrl}
                alt="User avatar"
              />
              <h2 className="mt-4 text-2xl font-bold text-on-surface">{user.name}</h2>
              <div className="mt-2 text-on-surface-secondary">
                <p>{user.sex}, {user.age}</p>
              </div>
              <button className="mt-4 w-full px-4 py-2 border border-gray-300 dark:border-slate-600 text-sm font-medium rounded-md shadow-sm text-gray-700 dark:text-on-surface-secondary bg-white dark:bg-slate-700 hover:bg-gray-50 dark:hover:bg-slate-600">
                Editează Profil
              </button>
            </div>

            {/* Medical Conditions */}
            <div className="bg-surface rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-on-surface mb-4">Condiții Medicale</h3>
                <fieldset>
                    <legend className="sr-only">Condiții Medicale</legend>
                    <div className="space-y-3">
                        {medicalConditions.map((condition) => (
                            <div key={condition.id} className="flex items-center">
                                <input id={condition.id} name="medical-condition" type="checkbox" className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" />
                                <label htmlFor={condition.id} className="ml-3 block text-sm font-medium text-on-surface-secondary">{condition.label}</label>
                            </div>
                        ))}
                    </div>
                </fieldset>
            </div>
          </div>
          
          <div className="lg:col-span-2 space-y-8">
            {/* Daily Journal */}
            <div className="bg-surface rounded-lg shadow-md p-6">
                 <h3 className="text-lg font-semibold text-on-surface mb-4">Jurnal Zilnic (Auto-raportat)</h3>
                 <div className="space-y-6">
                    <div>
                        <label htmlFor="mood" className="block text-sm font-medium text-on-surface-secondary">Cum te simți astăzi?</label>
                        <input type="range" id="mood" min="1" max="10" defaultValue="8" className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 mt-2"/>
                    </div>
                     <div>
                        <label htmlFor="energy" className="block text-sm font-medium text-on-surface-secondary">Nivel Energie</label>
                        <input type="range" id="energy" min="1" max="10" defaultValue="7" className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 mt-2"/>
                    </div>
                    <div>
                        <label htmlFor="symptoms" className="block text-sm font-medium text-on-surface-secondary">Simptome zilnice (opțional)</label>
                        <textarea id="symptoms" rows={2} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm bg-white dark:bg-slate-700 dark:border-slate-600 dark:placeholder-slate-400 dark:text-slate-50" placeholder="Ex: durere de cap, oboseală..."></textarea>
                    </div>
                 </div>
            </div>

            {/* Recent Values */}
            <div className="bg-surface rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-on-surface mb-4">Istoric Valori Recente</h3>
              <ul role="list" className="divide-y divide-gray-200 dark:divide-slate-700">
                {recentValues.map((item) => (
                  <li key={item.name} className="py-4 flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="p-2 rounded-full bg-slate-100 dark:bg-slate-700">{item.icon}</span>
                      <span className="ml-4 text-md font-medium text-on-surface">{item.name}</span>
                    </div>
                    <span className="text-md font-semibold text-on-surface-secondary">{item.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;