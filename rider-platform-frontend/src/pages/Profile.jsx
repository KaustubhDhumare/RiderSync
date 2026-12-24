// src/pages/Profile.jsx
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import {
  Camera,
  Mail,
  Phone,
  Calendar,
  Shield,
  Activity,
  Route,
} from "lucide-react";
import { Link } from "react-router-dom";

const Profile = () => {
  const { user } = useContext(AuthContext);

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    : "Recently Joined";

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-up">
      {/* Header / Banner Area */}
      <div className="relative rounded-3xl overflow-hidden glass-panel shadow-2xl">
        <div className="h-48 bg-gradient-to-r from-primary/25 via-surface to-accent/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-60"></div>
          <div className="pointer-events-none absolute top-0 right-0 w-72 h-72 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
        </div>

        {/* Profile Info Overlay */}
        <div className="px-6 sm:px-8 pb-8 relative">
          <div className="flex flex-col md:flex-row items-start md:items-end gap-6 -mt-16 mb-2">
            <div className="relative group shrink-0">
              <div className="h-32 w-32 rounded-2xl bg-background border-4 border-surface flex items-center justify-center text-4xl text-primary font-bold shadow-2xl overflow-hidden uppercase">
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  user?.name?.charAt(0) || "U"
                )}
              </div>
              <button
                aria-label="Update avatar"
                className="absolute bottom-2 right-2 p-2 bg-primary text-background rounded-xl opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-secondary"
              >
                <Camera className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1">
              <h1 className="text-3xl font-extrabold text-textMain tracking-tight">
                {user?.name || "Rider Name"}
              </h1>
              <p className="text-xs font-mono text-primary mt-1">ACTIVE RIDER</p>
            </div>

            <Link
              to="/settings"
              className="px-6 py-2.5 bg-background/80 border border-white/[0.1] hover:border-primary/40 hover:bg-surfaceElevated text-textMain font-semibold rounded-xl transition-all shadow-sm shrink-0 text-sm"
            >
              Edit Profile
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Personal Info */}
        <div className="space-y-6">
          <div className="glass-panel rounded-2xl p-6 shadow-lg">
            <h2 className="text-lg font-bold text-textMain mb-6 flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" /> Personal Details
            </h2>

            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-textMuted mb-1.5">Email Address</p>
                <div className="flex items-center gap-3 text-sm text-textMain bg-background/80 p-3 rounded-xl border border-white/[0.06]">
                  <Mail className="h-4 w-4 text-primary shrink-0" />
                  <span className="truncate">
                    {user?.email || "Not provided"}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-textMuted mb-1.5">Phone Number</p>
                <div className="flex items-center gap-3 text-sm text-textMain bg-background/80 p-3 rounded-xl border border-white/[0.06]">
                  <Phone className="h-4 w-4 text-primary shrink-0" />
                  {user?.phone || "Not provided"}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-textMuted mb-1.5">Member Since</p>
                <div className="flex items-center gap-3 text-sm text-textMain bg-background/80 p-3 rounded-xl border border-white/[0.06]">
                  <Calendar className="h-4 w-4 text-primary shrink-0" />
                  {memberSince}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Stats & Bio */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel rounded-2xl p-6 shadow-lg">
            <h2 className="text-lg font-bold text-textMain mb-6">
              Lifetime Statistics
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-background/80 p-5 rounded-2xl border border-white/[0.08] text-center hover:border-primary/40 transition-all hover:-translate-y-0.5">
                <Route className="h-6 w-6 text-primary mx-auto mb-2.5" />
                <h3 className="text-3xl font-extrabold font-mono text-textMain">
                  {user?.totalRides || 0}
                </h3>
                <p className="text-xs text-textMuted mt-1 uppercase tracking-wider font-semibold">Total Routes</p>
              </div>
              <div className="bg-background/80 p-5 rounded-2xl border border-white/[0.08] text-center hover:border-accent/40 transition-all hover:-translate-y-0.5">
                <Activity className="h-6 w-6 text-accent mx-auto mb-2.5" />
                <h3 className="text-3xl font-extrabold font-mono text-textMain">
                  {user?.totalDistance
                    ? Number(user.totalDistance).toFixed(1)
                    : 0}
                </h3>
                <p className="text-xs text-textMuted mt-1 uppercase tracking-wider font-semibold">Distance (km)</p>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6 shadow-lg">
            <h2 className="text-lg font-bold text-textMain mb-3">About Me</h2>
            <p className="text-sm text-textMuted leading-relaxed whitespace-pre-wrap">
              {user?.bio || "This rider hasn't added a bio yet."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
