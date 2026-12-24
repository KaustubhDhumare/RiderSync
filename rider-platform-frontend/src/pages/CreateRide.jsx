// src/pages/CreateRide.jsx
import { useContext, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { RideContext } from "../context/RideContext.jsx";
import {
  Navigation,
  Calendar,
  Clock,
  Users,
  Shield,
  Loader2,
  Route,
  AlertCircle,
} from "lucide-react";
import axios from "axios";
import LocationInput from "../components/LocationInput.jsx";

const CreateRide = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { createRide, isLoading } = useContext(RideContext);
  const navigate = useNavigate();

  const [startLoc, setStartLoc] = useState(null);
  const [destLoc, setDestLoc] = useState(null);
  const [distance, setDistance] = useState(0);
  const [formError, setFormError] = useState("");
  const [isLocating, setIsLocating] = useState(false);

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const fetchCurrentLocation = () => {
    if (!navigator.geolocation) {
      setFormError("Your browser does not support GPS location.");
      return;
    }

    setIsLocating(true);
    setFormError("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const res = await axios.get(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
          );
          const addressName = res.data.display_name;

          const currentLocation = {
            name: addressName,
            coords: { lat: latitude, lng: longitude },
          };

          setStartLoc(currentLocation);
          setIsLocating(false);
        } catch (err) {
          setFormError(
            "Failed to convert your coordinates to an address. Try searching manually.",
          );
          setIsLocating(false);
        }
      },
      () => {
        setFormError(
          "Location access denied. Please allow GPS permissions in your browser.",
        );
        setIsLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  useEffect(() => {
    const calculateDistance = async () => {
      if (startLoc && destLoc) {
        try {
          const url = `https://router.project-osrm.org/route/v1/driving/${startLoc.coords.lng},${startLoc.coords.lat};${destLoc.coords.lng},${destLoc.coords.lat}?overview=false`;
          const res = await axios.get(url);

          if (res.data.routes && res.data.routes.length > 0) {
            const km = (res.data.routes[0].distance / 1000).toFixed(1);
            setDistance(Number(km));
          }
        } catch (err) {
          console.error("Failed to calculate distance with OSRM:", err);
        }
      }
    };

    calculateDistance();
  }, [startLoc, destLoc]);

  const onSubmit = async (data) => {
    if (!startLoc || !destLoc) {
      setFormError(
        "Please select a valid Starting Location and Destination from the dropdown suggestions.",
      );
      return;
    }
    setFormError("");

    const payload = {
      ...data,
      startLocation: startLoc,
      destination: destLoc,
      distance: distance,
      duration: Number((distance / 60).toFixed(1)),
    };

    try {
      const newRide = await createRide(payload);
      navigate(`/tracking/${newRide.roomCode}`);
    } catch (err) {
      setFormError(err.message || "Failed to create ride. Please try again.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-up">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-textMain mb-2 tracking-tight">
          Deploy a New Ride Room
        </h1>
        <p className="text-sm text-textMuted">
          Set your route, schedule the start time, and invite your pack.
        </p>
      </div>

      <div className="glass-panel rounded-3xl p-6 md:p-8 shadow-2xl">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-8 relative z-10"
        >
          {formError && (
            <div className="bg-red-500/10 border border-red-500/25 text-red-400 px-4 py-3 rounded-xl flex items-center gap-3 text-sm animate-scale-in">
              <AlertCircle className="h-5 w-5 shrink-0" />
              <p>{formError}</p>
            </div>
          )}

          {/* Route Details */}
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-textMain border-b border-white/[0.08] pb-3">
              Route Details
            </h2>

            <div>
              <label className="block text-sm font-medium text-textMuted mb-2">
                Ride Name
              </label>
              <input
                type="text"
                {...register("name", { required: "Ride name is required" })}
                placeholder="e.g., Sunday Morning Canyon Run"
                className="block w-full px-4 py-3 border border-white/[0.08] bg-background/80 rounded-xl text-textMain placeholder:text-textMuted/50 focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all focus:outline-none text-sm"
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-red-400">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-end">
                  <label className="block text-sm font-medium text-textMuted">
                    Starting Location
                  </label>
                  <button
                    type="button"
                    onClick={fetchCurrentLocation}
                    disabled={isLocating}
                    className="text-xs font-bold text-primary flex items-center gap-1.5 hover:text-secondary transition-colors disabled:opacity-50"
                  >
                    {isLocating ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Navigation className="h-3.5 w-3.5" />
                    )}
                    Use Current GPS
                  </button>
                </div>

                <LocationInput
                  placeholder="Search city, area, or landmark..."
                  onLocationSelect={setStartLoc}
                  externalValue={startLoc ? startLoc.name : ""}
                />
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-end">
                  <label className="block text-sm font-medium text-textMuted">
                    Destination
                  </label>
                </div>
                <LocationInput
                  placeholder="Where are you heading?..."
                  onLocationSelect={setDestLoc}
                  externalValue={destLoc ? destLoc.name : ""}
                />
              </div>
            </div>

            <div
              className={`grid transition-[grid-template-rows] duration-500 ease-in-out ${
                distance > 0 ? "grid-rows-[1fr] mt-6" : "grid-rows-[0fr] mt-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="flex items-center gap-5 p-5 bg-primary/10 border border-primary/25 rounded-2xl w-full shadow-inner">
                  <div className="bg-background/90 p-3 rounded-xl shrink-0 shadow-sm border border-white/[0.08]">
                    <Route className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-xs font-semibold uppercase tracking-wider text-textMuted leading-tight mb-1">
                      Calculated Route Distance
                    </p>
                    <p className="text-2xl font-extrabold font-mono text-textMain leading-tight">
                      {distance}{" "}
                      <span className="text-sm font-sans text-primary">km</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Schedule & Access */}
          <div className="space-y-6 pt-2">
            <h2 className="text-lg font-bold text-textMain border-b border-white/[0.08] pb-3">
              Schedule & Access
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-textMuted mb-2">
                  Date
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Calendar className="h-4 w-4 text-textMuted group-focus-within:text-primary transition-colors" />
                  </div>
                  <input
                    type="date"
                    min={minDate}
                    {...register("date", {
                      required: "Date is required",
                      validate: (value) =>
                        value >= minDate ||
                        "You cannot schedule a ride in the past. Select today or later.",
                    })}
                    className="block w-full pl-10 pr-3 py-3 border border-white/[0.08] bg-background/80 rounded-xl text-textMain focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all focus:outline-none text-sm [color-scheme:dark]"
                  />
                </div>
                {errors.date && (
                  <p className="mt-1.5 text-xs text-red-400">
                    {errors.date.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-textMuted mb-2">
                  Time
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Clock className="h-4 w-4 text-textMuted group-focus-within:text-primary transition-colors" />
                  </div>
                  <input
                    type="time"
                    {...register("time", { required: "Time is required" })}
                    className="block w-full pl-10 pr-3 py-3 border border-white/[0.08] bg-background/80 rounded-xl text-textMain focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all focus:outline-none text-sm [color-scheme:dark]"
                  />
                </div>
                {errors.time && (
                  <p className="mt-1.5 text-xs text-red-400">
                    {errors.time.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-textMuted mb-2">
                  Maximum Riders
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Users className="h-4 w-4 text-textMuted group-focus-within:text-primary transition-colors" />
                  </div>
                  <input
                    type="number"
                    defaultValue={15}
                    {...register("maxRiders", {
                      min: {
                        value: 2,
                        message: "A ride needs at least 2 people",
                      },
                      max: {
                        value: 15,
                        message: "Maximum limit is 15 riders per room",
                      },
                    })}
                    className="block w-full pl-10 pr-3 py-3 border border-white/[0.08] bg-background/80 rounded-xl text-textMain focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all focus:outline-none text-sm"
                  />
                </div>
                {errors.maxRiders && (
                  <p className="mt-1.5 text-xs text-red-400">
                    {errors.maxRiders.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-textMuted mb-2">
                  Visibility
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Shield className="h-4 w-4 text-textMuted group-focus-within:text-primary transition-colors" />
                  </div>
                  <select
                    {...register("visibility")}
                    className="block w-full pl-10 pr-3 py-3 border border-white/[0.08] bg-background/80 rounded-xl text-textMain focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all appearance-none focus:outline-none text-sm"
                  >
                    <option value="private">Private (Invite Link Only)</option>
                    <option value="public">Public (Visible on Map)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/[0.06] flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="px-6 py-3 font-semibold text-textMain bg-background/80 border border-white/[0.08] rounded-xl hover:bg-surfaceElevated transition-colors text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-8 py-3 font-bold text-background bg-primary rounded-xl hover:bg-secondary transition-all hover:-translate-y-0.5 shadow-lg shadow-primary/25 flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 text-sm"
            >
              {isLoading ? (
                <Loader2 className="animate-spin h-5 w-5" />
              ) : (
                "Launch Ride Room"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateRide;
