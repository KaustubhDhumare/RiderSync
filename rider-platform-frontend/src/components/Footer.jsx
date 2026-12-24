// src/components/Footer.jsx
import { MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-background/90 border-t border-white/[0.08] pt-14 pb-8 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2.5">
            <img
              src="/ridersync-logo.png"
              alt="RiderSync Logo"
              className="h-8 w-8 rounded-lg object-cover border border-white/10"
            />
            <span className="text-xl font-extrabold tracking-tight text-textMain">
              Rider<span className="text-primary">Sync</span>
            </span>
          </div>
          <div className="flex gap-8 text-sm text-textMuted">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-white/[0.05] text-center text-xs text-textMuted/70">
          &copy; {new Date().getFullYear()} RiderSync Platform. Engineered for real-time group rides.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
