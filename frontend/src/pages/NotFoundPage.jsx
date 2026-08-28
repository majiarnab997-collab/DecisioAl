import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Button from '../components/common/Button';
import { Home, ArrowLeft } from 'lucide-react';

export const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 py-16">
        <span className="text-6xl font-extrabold text-indigo-600 mb-2">404</span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">Page Not Found</h1>
        <p className="text-sm text-slate-500 max-w-sm mb-6">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>

        <Link to="/dashboard">
          <Button variant="primary" icon={Home} size="md">
            Return to Dashboard
          </Button>
        </Link>
      </main>

      <Footer />
    </div>
  );
};

export default NotFoundPage;
