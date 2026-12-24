// src/pages/RideHistory.jsx
import { useState, useContext, useEffect } from 'react';
import { Calendar, MapPin, Route, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { RideContext } from '../context/RideContext';
import { AuthContext } from '../context/AuthContext';
import { useLocation } from 'react-router-dom';

const RideHistory = () => {
  const { userRides, fetchUserRides } = useContext(RideContext);
  const { refreshUser } = useContext(AuthContext);

  const location = useLocation();

  const [currentPage, setCurrentPage] = useState(1);
  const ridesPerPage = 10;

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    fetchUserRides();

    if (location.state?.refreshStats) {
      refreshUser();
      window.history.replaceState({}, document.title);
    }
  }, [fetchUserRides, refreshUser, location.state]);

  useEffect(() => {
    setCurrentPage(1);
  }, [startDate, endDate]);

  const pastRides = userRides.filter(r => r.status === 'completed' || r.status === 'cancelled');

  const filteredRides = pastRides.filter(ride => {
    if (!startDate && !endDate) return true;

    const rDate = new Date(ride.date);
    const sDate = startDate ? new Date(startDate) : null;
    const eDate = endDate ? new Date(endDate) : null;

    if (sDate && rDate < sDate) return false;
    if (eDate && rDate > eDate) return false;

    return true;
  });

  const indexOfLastRide = currentPage * ridesPerPage;
  const indexOfFirstRide = indexOfLastRide - ridesPerPage;
  const currentRides = filteredRides.slice(indexOfFirstRide, indexOfLastRide);
  const totalPages = Math.ceil(filteredRides.length / ridesPerPage);

  const clearFilters = () => {
    setStartDate('');
    setEndDate('');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-up">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-textMain mb-1 tracking-tight">Ride History</h1>
          <p className="text-sm text-textMuted">Review your past routes, distances, and track your overall progress.</p>
        </div>
      </div>

      {/* Date Range Filter */}
      <div className="glass-panel rounded-2xl p-4 flex flex-wrap items-center gap-4 shadow-lg">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-primary" />
          <span className="text-xs font-bold text-textMain uppercase tracking-wider">Filter Dates:</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="bg-background/80 border border-white/[0.08] rounded-xl px-3 py-2 text-sm text-textMain focus:ring-2 focus:ring-primary/40 focus:border-primary/60 outline-none [color-scheme:dark] transition-all"
          />
          <span className="text-textMuted text-xs font-medium">to</span>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="bg-background/80 border border-white/[0.08] rounded-xl px-3 py-2 text-sm text-textMain focus:ring-2 focus:ring-primary/40 focus:border-primary/60 outline-none [color-scheme:dark] transition-all"
          />
        </div>

        {(startDate || endDate) && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1.5 text-xs font-bold text-red-400 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 px-3 py-2 rounded-xl transition-colors ml-auto"
          >
            <X className="h-3.5 w-3.5" /> Clear
          </button>
        )}
      </div>

      {/* Data Table */}
      <div className="glass-panel rounded-2xl shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-background/60 border-b border-white/[0.08] text-textMuted text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">Ride Info</th>
                <th className="px-6 py-4 font-semibold">Route</th>
                <th className="px-6 py-4 font-semibold">Metrics</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {currentRides.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center py-14">
                    <p className="text-textMuted text-sm font-medium">No past rides found in this date range.</p>
                  </td>
                </tr>
              ) : (
                currentRides.map((ride) => (
                  <tr key={ride._id} className="hover:bg-white/[0.03] transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-bold text-textMain group-hover:text-primary transition-colors mb-1">
                        {ride.name}
                      </div>
                      <div className="text-xs text-textMuted flex items-center gap-1.5 font-mono">
                        <Calendar className="h-3 w-3 text-textMuted/70" /> {ride.date} • {ride.roomCode}
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-textMain mb-1">
                        <MapPin className="h-3.5 w-3.5 text-accent shrink-0" />
                        <span className="truncate max-w-[220px]">{ride.startLocation?.name}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-textMuted">
                        <Route className="h-3.5 w-3.5 text-primary shrink-0" />
                        <span className="truncate max-w-[220px]">{ride.destination?.name}</span>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="text-sm font-bold font-mono text-textMain">{ride.distance} km</div>
                      <div className="text-xs text-textMuted">{ride.participants?.length || 1} Riders</div>
                    </td>

                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold border uppercase tracking-wider ${
                        ride.status === 'completed'
                          ? 'bg-primary/15 text-primary border-primary/25'
                          : 'bg-red-500/15 text-red-400 border-red-500/25'
                      }`}>
                        {ride.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        {filteredRides.length > 0 && (
          <div className="px-6 py-4 border-t border-white/[0.06] bg-background/40 flex items-center justify-between">
            <p className="text-xs sm:text-sm text-textMuted">
              Showing <span className="font-bold text-textMain font-mono">{(currentPage - 1) * ridesPerPage + 1}</span> to{" "}
              <span className="font-bold text-textMain font-mono">{Math.min(currentPage * ridesPerPage, filteredRides.length)}</span> of{" "}
              <span className="font-bold text-textMain font-mono">{filteredRides.length}</span> results
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                aria-label="Previous page"
                className="p-2 rounded-xl border border-white/[0.08] bg-surface text-textMuted hover:text-textMain disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                aria-label="Next page"
                className="p-2 rounded-xl border border-white/[0.08] bg-surface text-textMuted hover:text-textMain disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RideHistory;
