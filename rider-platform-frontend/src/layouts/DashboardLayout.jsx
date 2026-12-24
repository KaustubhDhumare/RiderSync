// src/layouts/DashboardLayout.jsx
import { useState, useContext } from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import {
  LayoutDashboard, PlusCircle, Map, History,
  User, Settings, LogOut, Menu, X, MapPin
} from 'lucide-react';

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Create Ride', path: '/create-ride', icon: PlusCircle },
    { name: 'Live Tracking', path: '/tracking', icon: Map },
    { name: 'Ride History', path: '/history', icon: History },
    { name: 'Profile', path: '/profile', icon: User },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  const SidebarContent = () => (
    <div className="h-full flex flex-col justify-between py-6">
      <div className="px-5">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3 mb-10 px-2 group">
          <img
            src="/ridersync-logo.png"
            alt="RiderSync Logo"
            className="h-10 w-10 rounded-xl object-cover border border-white/10 shadow-md group-hover:scale-105 transition-transform duration-200"
          />
          <span className="text-xl font-extrabold tracking-tight text-textMain">
            Rider<span className="text-primary">Sync</span>
          </span>
        </Link>

        {/* Navigation */}
        <nav className="space-y-1.5">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setIsSidebarOpen(false)}
              className={({ isActive }) => `
                group relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium text-sm
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60
                ${isActive
                  ? 'bg-primary text-background font-bold shadow-lg shadow-primary/25'
                  : 'text-textMuted hover:bg-white/[0.05] hover:text-textMain'}
              `}
            >
              {({ isActive }) => (
                <>
                  <item.icon className={`h-5 w-5 transition-transform duration-200 ${isActive ? 'scale-105' : 'group-hover:scale-110 group-hover:text-primary'}`} />
                  <span>{item.name}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* User Area & Logout */}
      <div className="px-5 border-t border-white/[0.08] pt-5">
        <div className="flex items-center gap-3 mb-4 p-2.5 rounded-xl bg-background/60 border border-white/[0.06]">
          <div className="relative shrink-0">
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="h-10 w-10 rounded-full object-cover border border-white/15"
              />
            ) : (
              <div className="h-10 w-10 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center text-primary font-bold">
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
            )}
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-primary ring-2 ring-surface"></span>
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-textMain truncate">{user?.name || 'Rider'}</p>
            <p className="text-xs text-textMuted truncate">{user?.email}</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 border border-transparent hover:border-red-500/20 transition-all duration-200 font-medium text-sm"
        >
          <LogOut className="h-4 w-4" />
          Log Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background bg-grid-pattern flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-72 bg-surface/65 backdrop-blur-xl border-r border-white/[0.08] sticky top-0 h-screen shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
          isSidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
        <aside
          className={`absolute left-0 top-0 bottom-0 w-72 bg-surface/95 backdrop-blur-xl shadow-2xl border-r border-white/[0.08] z-10 transform transition-transform duration-300 ease-out ${
            isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <SidebarContent />
          <button
            onClick={() => setIsSidebarOpen(false)}
            aria-label="Close navigation menu"
            className="absolute top-6 right-5 p-1.5 rounded-lg text-textMuted hover:text-textMain hover:bg-white/[0.06] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </aside>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* Mobile Header */}
        <div className="md:hidden sticky top-0 z-30 bg-background/85 backdrop-blur-xl border-b border-white/[0.08] px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <img
              src="/ridersync-logo.png"
              alt="RiderSync Logo"
              className="h-8 w-8 rounded-lg object-cover border border-white/10"
            />
            <span className="text-lg font-extrabold text-textMain">
              Rider<span className="text-primary">Sync</span>
            </span>
          </Link>
          <button
            onClick={() => setIsSidebarOpen(true)}
            aria-label="Open navigation menu"
            className="text-textMuted hover:text-textMain p-2 bg-surface border border-white/[0.08] rounded-xl transition-colors"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
