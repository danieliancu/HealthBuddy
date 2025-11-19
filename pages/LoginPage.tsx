import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Stethoscope, LogIn } from '../components/icons';
import { useAuth } from '../contexts/AuthContext';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const auth = useAuth();

  const from = location.state?.from?.pathname || "/dashboard";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    auth.login(() => {
        navigate(from, { replace: true });
    });
  };

  return (
    <div className="min-h-full flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-background">
      <div className="max-w-md w-full space-y-8">
        <div>
          <div className="flex justify-center text-primary">
            <Stethoscope className="h-12 w-auto" />
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-on-surface">
            Autentifică-te în contul tău
          </h2>
          <p className="mt-2 text-center text-sm text-on-surface-secondary">
            Pentru a accesa dashboard-ul personal.
          </p>
        </div>

        <div className="bg-blue-100 border-l-4 border-blue-500 text-blue-700 p-4 dark:bg-blue-900/20 dark:border-blue-600 dark:text-blue-300" role="alert">
          <p className="font-bold">Demo Login</p>
          <p>Poți introduce orice date. Acesta este un prototip, autentificarea este simulată.</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="email-address" className="sr-only">Adresă de email</label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                defaultValue="user@healthbuddy.com"
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm bg-white dark:bg-slate-700 dark:border-slate-600 dark:placeholder-slate-400 dark:text-slate-50"
                placeholder="Adresă de email"
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Parolă</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                defaultValue="password"
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm bg-white dark:bg-slate-700 dark:border-slate-600 dark:placeholder-slate-400 dark:text-slate-50"
                placeholder="Parolă"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-light"
            >
              <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                <LogIn className="h-5 w-5 text-primary-light group-hover:text-primary-light" aria-hidden="true" />
              </span>
              Autentificare
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
