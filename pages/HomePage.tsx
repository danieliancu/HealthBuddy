import React from 'react';
import { NavLink } from 'react-router-dom';
import { HeartPulse, Scale, BedDouble, Activity, CheckCircle, Lightbulb, Award } from '../components/icons';
import { blogPosts } from '../data/blogData';

const HomePage: React.FC = () => {
  const benefits = [
    { name: 'Tensiune & Puls', icon: <HeartPulse className="w-8 h-8 text-primary" />, description: 'Monitorizează-ți parametrii cardiovasculari esențiali.' },
    { name: 'Greutate & IMC', icon: <Scale className="w-8 h-8 text-secondary" />, description: 'Urmărește-ți progresul și înțelege compoziția corporală.' },
    { name: 'Somn & Recuperare', icon: <BedDouble className="w-8 h-8 text-indigo-500" />, description: 'Analizează calitatea somnului pentru o viață mai bună.' },
    { name: 'Activitate Fizică', icon: <Activity className="w-8 h-8 text-amber-500" />, description: 'Setează obiective și rămâi activ în fiecare zi.' },
  ];
  
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative bg-surface pt-16 pb-20 lg:pt-24 lg:pb-28">
         <div className="absolute inset-0">
             <img className="h-full w-full object-cover" src="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=1932&auto=format&fit=crop" alt="Wellness background" />
             <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" aria-hidden="true" />
         </div>
         <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl">
                <span className="block xl:inline">Sănătatea ta,</span>{' '}
                <span className="block text-primary-light xl:inline">prioritatea noastră.</span>
              </h1>
              <p className="mt-3 max-w-md mx-auto text-lg text-slate-200 sm:text-xl md:mt-5 md:max-w-3xl">
                HealthBuddy este asistentul tău personal de sănătate. Monitorizează, înțelege și îmbunătățește-ți starea de bine cu ajutorul tehnologiei.
              </p>
              <div className="mt-5 max-w-md mx-auto sm:flex sm:justify-center md:mt-8">
                <div className="rounded-md shadow">
                  <NavLink to="/register" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary-dark md:py-4 md:text-lg md:px-10">
                    Creează cont
                  </NavLink>
                </div>
                <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
                  <NavLink to="/dashboard" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-primary bg-white hover:bg-gray-50 dark:text-on-surface dark:bg-surface dark:hover:bg-slate-200 md:py-4 md:text-lg md:px-10">
                    Vezi Demo
                  </NavLink>
                </div>
              </div>
            </div>
         </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-on-surface sm:text-4xl">Cum Funcționează?</h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-on-surface-secondary">
                Monitorizarea sănătății nu a fost niciodată mai simplă. Urmează 3 pași simpli.
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <div className="text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-white mx-auto">
                  <span className="text-xl font-bold">1</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-on-surface">Conectează Dispozitivele</h3>
                <p className="mt-2 text-base text-on-surface-secondary">Sincronizează automat datele de la tensiometru, smartwatch sau cântar inteligent.</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-white mx-auto">
                  <span className="text-xl font-bold">2</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-on-surface">Monitorizează Progresul</h3>
                <p className="mt-2 text-base text-on-surface-secondary">Vizionează grafice intuitive și înțelege trendurile stării tale de sănătate direct în dashboard.</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-white mx-auto">
                  <span className="text-xl font-bold">3</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-on-surface">Primește Perspective AI</h3>
                <p className="mt-2 text-base text-on-surface-secondary">Primește avertizări și sfaturi personalizate de la asistentul nostru inteligent.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-slate-50 dark:bg-slate-800/50 py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-on-surface">Tot ce ai nevoie într-un singur loc</h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-on-surface-secondary">
                Centralizează toți indicatorii importanți pentru o imagine de ansamblu completă.
              </p>
            </div>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <div key={benefit.name} className="bg-surface rounded-lg p-6 shadow-md text-center flex flex-col items-center">
                  <div className="flex-shrink-0">
                    <div className="inline-flex items-center justify-center h-12 w-12 rounded-md bg-primary-light/50 text-primary">
                      {benefit.icon}
                    </div>
                  </div>
                  <h3 className="mt-4 text-lg font-medium text-on-surface tracking-tight">{benefit.name}</h3>
                  <p className="mt-2 text-base text-on-surface-secondary flex-grow">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Pricing Section */}
       <section className="py-16 sm:py-20 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="text-center">
                  <h2 className="text-3xl font-extrabold text-on-surface sm:text-4xl">Pachete de Monitorizare</h2>
                  <p className="mt-4 max-w-2xl mx-auto text-lg text-on-surface-secondary">Alege planul care ți se potrivește pentru a-ți atinge obiectivele de sănătate.</p>
              </div>

              <div className="mt-12 space-y-8 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-x-8">
                  {/* Basic Plan */}
                  <div className="relative p-8 bg-surface border rounded-2xl shadow-sm flex flex-col">
                      <h3 className="text-xl font-semibold text-on-surface">Basic</h3>
                      <p className="mt-2 text-on-surface-secondary">Pentru monitorizarea esențială.</p>
                      <p className="mt-6">
                          <span className="text-4xl font-extrabold text-on-surface">Gratuit</span>
                      </p>
                      <ul className="mt-6 space-y-4">
                          <li className="flex items-start"><CheckCircle className="flex-shrink-0 w-6 h-6 text-green-500 mr-2"/><span className="text-on-surface-secondary">Înregistrare manuală nelimitată</span></li>
                          <li className="flex items-start"><CheckCircle className="flex-shrink-0 w-6 h-6 text-green-500 mr-2"/><span className="text-on-surface-secondary">Grafice de bază</span></li>
                          <li className="flex items-start"><CheckCircle className="flex-shrink-0 w-6 h-6 text-green-500 mr-2"/><span className="text-on-surface-secondary">Conectare 1 dispozitiv</span></li>
                      </ul>
                       <NavLink to="/register" className="mt-8 block w-full bg-gray-200 dark:bg-slate-700 rounded-md py-2 text-sm font-semibold text-on-surface text-center hover:bg-gray-300 dark:hover:bg-slate-600">Începe gratuit</NavLink>
                  </div>
                  {/* Plus Plan */}
                  <div className="relative p-8 bg-surface border-2 border-primary rounded-2xl shadow-xl flex flex-col">
                      <div className="flex justify-between">
                          <h3 className="text-xl font-semibold text-on-surface">Plus</h3>
                          <p className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold tracking-wide bg-primary-light text-primary-dark">Popular</p>
                      </div>
                      <p className="mt-2 text-on-surface-secondary">Pentru perspective inteligente.</p>
                      <p className="mt-6">
                          <span className="text-4xl font-extrabold text-on-surface">49</span>
                          <span className="text-base font-medium text-on-surface-secondary">RON/lună</span>
                      </p>
                      <ul className="mt-6 space-y-4">
                          <li className="flex items-start"><CheckCircle className="flex-shrink-0 w-6 h-6 text-green-500 mr-2"/><span className="text-on-surface-secondary">Toate funcționalitățile Basic</span></li>
                          <li className="flex items-start"><Lightbulb className="flex-shrink-0 w-6 h-6 text-green-500 mr-2"/><span className="text-on-surface-secondary">Perspective și alerte AI</span></li>
                          <li className="flex items-start"><CheckCircle className="flex-shrink-0 w-6 h-6 text-green-500 mr-2"/><span className="text-on-surface-secondary">Rapoarte de sănătate exportabile</span></li>
                          <li className="flex items-start"><CheckCircle className="flex-shrink-0 w-6 h-6 text-green-500 mr-2"/><span className="text-on-surface-secondary">Conectare până la 5 dispozitive</span></li>
                      </ul>
                      <NavLink to="/register" className="mt-8 block w-full bg-primary rounded-md py-2 text-sm font-semibold text-white text-center hover:bg-primary-dark">Alege Plus</NavLink>
                  </div>
                  {/* Premium Plan */}
                  <div className="relative p-8 bg-surface border rounded-2xl shadow-sm flex flex-col">
                      <h3 className="text-xl font-semibold text-on-surface">Premium</h3>
                      <p className="mt-2 text-on-surface-secondary">Pentru monitorizare avansată.</p>
                      <p className="mt-6">
                          <span className="text-4xl font-extrabold text-on-surface">99</span>
                          <span className="text-base font-medium text-on-surface-secondary">RON/lună</span>
                      </p>
                      <ul className="mt-6 space-y-4">
                          <li className="flex items-start"><CheckCircle className="flex-shrink-0 w-6 h-6 text-green-500 mr-2"/><span className="text-on-surface-secondary">Toate funcționalitățile Plus</span></li>
                          <li className="flex items-start"><Award className="flex-shrink-0 w-6 h-6 text-green-500 mr-2"/><span className="text-on-surface-secondary">Planuri personalizate AI</span></li>
                          <li className="flex items-start"><CheckCircle className="flex-shrink-0 w-6 h-6 text-green-500 mr-2"/><span className="text-on-surface-secondary">Monitorizare EKG (cu dispozitiv compatibil)</span></li>
                          <li className="flex items-start"><CheckCircle className="flex-shrink-0 w-6 h-6 text-green-500 mr-2"/><span className="text-on-surface-secondary">Conectare dispozitive nelimitate</span></li>
                      </ul>
                       <NavLink to="/register" className="mt-8 block w-full bg-gray-200 dark:bg-slate-700 rounded-md py-2 text-sm font-semibold text-on-surface text-center hover:bg-gray-300 dark:hover:bg-slate-600">Alege Premium</NavLink>
                  </div>
              </div>
            </div>
          </div>
      </section>

      {/* Blog Section */}
      <section className="bg-slate-50 dark:bg-slate-800/50 py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-on-surface">Blogul Sănătății</h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-on-surface-secondary">
                Articole și sfaturi pentru un stil de viață sănătos.
              </p>
            </div>
            <div className="mt-12 max-w-lg mx-auto grid gap-8 lg:grid-cols-3 lg:max-w-none">
              {latestPosts.map((post) => (
                <div key={post.title} className="flex flex-col rounded-lg shadow-lg overflow-hidden transition-transform transform hover:scale-105">
                  <div className="flex-shrink-0">
                    <img className="h-48 w-full object-cover" src={post.imageUrl} alt={post.title} />
                  </div>
                  <div className="flex-1 bg-surface p-6 flex flex-col justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-primary">
                        <span className="hover:underline">{post.category}</span>
                      </p>
                      <NavLink to={`/blog/${post.slug}`} className="block mt-2">
                        <p className="text-xl font-semibold text-on-surface">{post.title}</p>
                        <p className="mt-3 text-base text-on-surface-secondary">{post.summary}</p>
                      </NavLink>
                    </div>
                    <div className="mt-6 flex items-center">
                      <NavLink to={`/blog/${post.slug}`} className="text-base font-semibold text-primary hover:text-primary-dark">Citește mai mult</NavLink>
                    </div>
                  </div>
                </div>
              ))}
            </div>
             <div className="mt-12 text-center">
                  <NavLink to="/blog" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-light transition-colors duration-200">
                      Vezi toate articolele
                  </NavLink>
              </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;