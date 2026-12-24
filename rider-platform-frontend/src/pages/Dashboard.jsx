// src/pages/Dashboard.jsx
import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { RideContext } from '../context/RideContext';
import { Map as MapIcon, Activity, PlusCircle, ArrowRight, Route, Loader2, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, refreshUser } = useContext(AuthContext);
  const { userRides, fetchUserRides, isLoading } = useContext(RideContext);
  const navigate = useNavigate();

  const [joinCode, setJoinCode] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const ridesPerPage = 4;

  useEffect(() => {
    fetchUserRides();
    refreshUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleJoinByCode = () => {
    if (joinCode.trim()) {
      navigate(`/tracking/${joinCode.toUpperCase()}`);
    }
  };

  const stats = [
    { title: "Total Rides", value: user?.totalRides || 0, icon: Route, color: "text-sky-400", bg: "bg-sky-500/10 border-sky-500/20" },
    { title: "Active Rooms", value: userRides.filter(r => r.status === 'active').length || 0, icon: MapIcon, color: "text-primary", bg: "bg-primary/10 border-primary/20" },
    { title: "Distance (km)", value: user?.totalDistance ? Number(user.totalDistance).toFixed(1) : "0.0", icon: Activity, color: "text-accent", bg: "bg-accent/10 border-accent/20" },
  ];

  const indexOfLastRide = currentPage * ridesPerPage;
  const indexOfFirstRide = indexOfLastRide - ridesPerPage;
  const currentRides = userRides.slice(indexOfFirstRide, indexOfLastRide);
  const totalPages = Math.ceil(userRides.length / ridesPerPage);

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-up">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-textMain mb-1 tracking-tight">
            Welcome back, <span className="text-primary">{user?.name?.split(' ')[0] || 'Rider'}</span>!
          </h1>
          <p className="text-sm text-textMuted">Here's what's happening on your routes today.</p>
        </div>
        <Link
          to="/create-ride"
          className="bg-primary hover:bg-secondary text-background font-bold px-6 py-3 rounded-xl transition-all duration-200 shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 flex items-center gap-2 text-sm"
        >
          <PlusCircle className="h-5 w-5" /> New Ride Room
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="glass-panel p-6 rounded-2xl hover:border-primary/35 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group relative overflow-hidden"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-4 ${stat.bg} group-hover:scale-110 transition-transform duration-300`}>
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
            </div>
            <p className="text-textMuted text-xs font-semibold uppercase tracking-wider mb-1">{stat.title}</p>
            <h3 className="text-3xl font-extrabold text-textMain font-mono tabular-nums">{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Recent Activity */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-textMain tracking-tight">My Garage Rooms</h2>
            <Link to="/history" className="text-xs font-semibold text-primary hover:text-secondary flex items-center gap-1 transition-colors">
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="glass-panel rounded-2xl overflow-hidden min-h-[220px] flex flex-col">
            {isLoading ? (
              <div className="flex justify-center items-center flex-1 py-14">
                <Loader2 className="animate-spin h-8 w-8 text-primary" />
              </div>
            ) : userRides.length === 0 ? (
              <div className="text-center py-14 px-4 flex-1 flex flex-col items-center justify-center">
                <p className="text-textMuted mb-3 text-sm">You haven't created or joined any rides yet.</p>
                <Link to="/create-ride" className="text-sm text-primary hover:underline font-semibold">
                  Create your first ride
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 divide-y divide-white/[0.06]">
                  {currentRides.map((ride) => (
                    <div
                      key={ride._id}
                      className="p-5 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-white/[0.03] transition-colors gap-4 group"
                    >
                      <div className="flex items-start sm:items-center gap-4 min-w-0">
                        <div className={`w-2.5 h-2.5 rounded-full mt-1.5 sm:mt-0 shrink-0 ${
                          ride.status === 'active'
                            ? 'bg-primary'
                            : ride.status === 'completed'
                              ? 'bg-emerald-500'
                              : 'bg-textMuted/50'
                        }`}></div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <h4 className="font-bold text-textMain group-hover:text-primary transition-colors truncate">
                              {ride.name}
                            </h4>
                            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-background/80 border border-white/[0.08] text-textMuted">
                              {ride.visibility}
                            </span>
                          </div>
                          <p className="text-xs text-textMuted mt-1">
                            {ride.date} • Code: <span className="text-primary font-mono font-semibold">{ride.roomCode}</span>
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => navigate(`/tracking/${ride.roomCode}`)}
                        className="w-full sm:w-auto px-4 py-2 text-xs font-bold border border-white/[0.1] bg-background/70 rounded-xl hover:bg-primary hover:text-background hover:border-primary text-textMain transition-all shrink-0"
                      >
                        {ride.status === 'active' ? 'Re-join Map' : 'View Room'}
                      </button>
                    </div>
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="px-5 py-3 border-t border-white/[0.06] bg-background/40 flex items-center justify-between mt-auto">
                    <span className="text-xs text-textMuted font-mono">
                      Page {currentPage} / {totalPages}
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        aria-label="Previous page"
                        className="p-1.5 rounded-lg border border-white/[0.08] bg-surface text-textMuted hover:text-textMain disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        aria-label="Next page"
                        className="p-1.5 rounded-lg border border-white/[0.08] bg-surface text-textMuted hover:text-textMain disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Right Column: Quick Actions */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-textMain tracking-tight">Quick Actions</h2>
          <div className="glass-panel rounded-2xl p-6 group">
            <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center mb-4">
              <MapIcon className="h-5 w-5 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-textMain mb-1.5">Join by Code</h3>
            <p className="text-xs text-textMuted mb-5 leading-relaxed">
              Have an invite code from a friend? Enter it here to join the live map instantly.
            </p>
            <div className="flex gap-2 relative z-10">
              <input
                type="text"
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value)}
                placeholder="e.g. X7K9P2"
                className="flex-1 min-w-0 bg-background/80 border border-white/[0.08] rounded-xl px-3.5 py-2.5 text-sm text-textMain placeholder:text-textMuted/50 focus:ring-2 focus:ring-primary/40 focus:border-primary/60 focus:outline-none uppercase font-mono transition-all"
              />
              <button
                onClick={handleJoinByCode}
                disabled={!joinCode.trim()}
                className="bg-primary text-background font-bold px-4 py-2.5 rounded-xl hover:bg-secondary transition-all shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              >
                Join
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
