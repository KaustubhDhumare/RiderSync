// src/pages/Home.jsx
import { Link } from "react-router-dom";
import { AuthContext } from '../context/AuthContext';
import { useContext } from 'react';
import {
  Shield,
  Zap,
  Globe,
  Users,
  Activity,
  MapPin,
  UserPlus,
  Route,
  Share2,
  Map,
} from "lucide-react";

const Home = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 pt-20 pb-24 lg:pt-28 lg:pb-32">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.08] animate-fade-up">
            Coordinate every group ride{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-400">
              on one live map.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-textMuted mb-10 leading-relaxed animate-fade-up stagger-1">
            Create private or public ride rooms, share live GPS locations with your
            pack, and keep everyone aligned from rollout to destination.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 animate-fade-up stagger-2">
            <Link
              to={user ? "/create-ride" : "/register"}
              className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-secondary text-background font-bold rounded-xl transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-primary/20 flex items-center justify-center"
            >
              Create Ride Room
            </Link>
            <Link
              to={user ? "/dashboard" : "/login"}
              className="w-full sm:w-auto px-8 py-4 bg-surface hover:bg-surfaceElevated border border-white/[0.08] text-textMain font-bold rounded-xl transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-center"
            >
              Join Existing Ride
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section — Open 2-column editorial grid */}
      <section id="features" className="py-20 border-t border-white/[0.06] bg-surface/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4 tracking-tight">
              Engineered for the Pack
            </h2>
            <p className="text-textMuted">
              Everything you need to coordinate group rides without switching between multiple apps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {[
              {
                icon: Globe,
                title: "Live Map Tracking",
                desc: "See where every rider is on the route with continuous Socket.IO coordinate updates.",
              },
              {
                icon: Zap,
                title: "Instant Sync",
                desc: "No manual refreshing. Speed, location, and room status are pushed directly to your screen.",
              },
              {
                icon: Shield,
                title: "Private Rooms",
                desc: "Create invite-only rooms with unique access codes so only your group can join.",
              },
              {
                icon: Users,
                title: "Pack Coordination",
                desc: "Keep every rider aligned on the same route polyline from rollout to final destination.",
              },
              {
                icon: Activity,
                title: "Ride Analytics",
                desc: "Save your routes, track total distance, and maintain a detailed history of your rides.",
              },
              {
                icon: MapPin,
                title: "Route Planning",
                desc: "Search locations, auto-calculate distance, and share the route onto everyone's map.",
              },
            ].map((feature, idx) => (
              <div key={idx} className="flex items-start gap-4 group">
                <div className="bg-surface border border-white/[0.08] w-11 h-11 rounded-xl flex items-center justify-center shrink-0 group-hover:border-primary/40 transition-colors">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1.5 text-textMain">{feature.title}</h3>
                  <p className="text-sm text-textMuted leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4 tracking-tight">
              How RiderSync Works
            </h2>
            <p className="text-textMuted">
              Get your entire riding group onto the same map in four steps.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: UserPlus,
                title: "Create Profile",
                desc: "Sign up and set up your rider profile and avatar.",
              },
              {
                icon: Route,
                title: "Plot Route",
                desc: "Set your start point, destination, and schedule the ride room.",
              },
              {
                icon: Share2,
                title: "Invite Pack",
                desc: "Share your unique room code with your friends or riding group.",
              },
              {
                icon: Map,
                title: "Ride & Track",
                desc: "Hit the road while everyone's location syncs live on the map.",
              },
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-start group">
                <div className="w-12 h-12 bg-surface border border-white/[0.08] rounded-xl flex items-center justify-center mb-4 group-hover:border-primary/40 transition-colors">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-base font-bold text-textMain mb-1.5">
                  {item.title}
                </h3>
                <p className="text-textMuted text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 tracking-tight">
            Ready to hit the road?
          </h2>
          <p className="text-textMuted text-base md:text-lg mb-8 max-w-xl mx-auto">
            Plan your next route, invite your group, and ride together without losing anyone along the way.
          </p>
          <Link
            to={user ? "/create-ride" : "/register"}
            className="inline-flex items-center justify-center px-8 py-4 bg-primary text-background font-bold rounded-xl hover:bg-secondary transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-primary/20"
          >
            {user ? "Create New Ride Room" : "Start Your First Ride"}
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
