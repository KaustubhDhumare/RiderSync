// src/pages/NotFound.jsx
import { Link } from 'react-router-dom';
import { MapPinOff, ArrowLeft, Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center px-4 py-12 text-center animate-fade-up">
      <div className="w-24 h-24 glass-panel rounded-3xl flex items-center justify-center mb-8 shadow-2xl">
        <MapPinOff className="h-11 w-11 text-red-400" />
      </div>

      <h1 className="text-6xl md:text-8xl font-extrabold text-textMain mb-4 tracking-tighter">
        404
      </h1>

      <h2 className="text-2xl md:text-3xl font-bold text-textMain mb-4">
        You've gone off-route!
      </h2>

      <p className="text-textMuted max-w-md mx-auto mb-10 text-base leading-relaxed">
        We can't find the page you're looking for. The ride room might have been deleted, or the link is incorrect.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => window.history.back()}
          className="flex items-center justify-center gap-2 px-6 py-3 glass-panel hover:bg-surfaceElevated text-textMain font-semibold rounded-xl transition-all"
        >
          <ArrowLeft className="h-4 w-4" /> Go Back
        </button>
        <Link
          to="/"
          className="flex items-center justify-center gap-2 px-6 py-3 bg-primary hover:bg-secondary text-background font-bold rounded-xl transition-all hover:-translate-y-0.5 shadow-lg shadow-primary/25"
        >
          <Home className="h-4 w-4" /> Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
