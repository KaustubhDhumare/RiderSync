// src/pages/Register.jsx
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  Lock,
  Loader2,
  AlertCircle,
  Eye,
  EyeOff,
  Camera,
} from "lucide-react";
import { authApi } from "../api/authApi";

const Register = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState(
    "https://api.dicebear.com/9.x/adventurer/svg?seed=Felix",
  );

  const avatars = [
    "https://api.dicebear.com/9.x/adventurer/svg?seed=Felix",
    "https://api.dicebear.com/9.x/adventurer/svg?seed=Mason",
    "https://api.dicebear.com/9.x/adventurer/svg?seed=Leo",
    "https://api.dicebear.com/9.x/adventurer/svg?seed=Bella",
    "https://api.dicebear.com/9.x/adventurer/svg?seed=Daisy",
    "https://api.dicebear.com/9.x/adventurer/svg?seed=Luna",
  ];

  const navigate = useNavigate();
  const password = watch("password");

  const onSubmit = async (data) => {
    setIsLoading(true);
    setApiError("");
    try {
      const { confirmPassword, ...registerData } = data;
      const finalData = {
        ...registerData,
        avatar: selectedAvatar
      };
      await authApi.register(finalData);
      navigate("/login");
    } catch (error) {
      setApiError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full glass-panel p-8 rounded-3xl shadow-2xl animate-fade-up">

        <div className="text-center mb-8 relative z-10">
          <h2 className="text-3xl font-extrabold text-textMain mb-2 tracking-tight">
            Join the Pack
          </h2>
          <p className="text-sm text-textMuted">
            Create your account and start organizing live rides.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6 relative z-10"
        >
          {apiError && (
            <div className="bg-red-500/10 border border-red-500/25 text-red-400 px-4 py-3 rounded-xl flex items-center gap-3 text-sm animate-scale-in">
              <AlertCircle className="h-5 w-5 shrink-0" />
              <p>{apiError}</p>
            </div>
          )}

          {/* Avatar Section */}
          <div className="flex flex-col items-center mb-6">
            <div
              onClick={() => setIsModalOpen(true)}
              className="relative group cursor-pointer"
            >
              <img
                src={selectedAvatar}
                alt="Selected Avatar"
                className="w-24 h-24 rounded-2xl border-2 border-primary/70 bg-background/80 object-cover shadow-lg shadow-primary/15 group-hover:opacity-85 transition-all"
              />
              <div className="absolute -bottom-2 -right-2 p-2 rounded-xl bg-primary text-background shadow-md group-hover:scale-110 transition-transform">
                <Camera className="h-4 w-4" />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="text-xs text-primary mt-3 font-semibold hover:text-secondary underline underline-offset-4 transition-colors"
            >
              Choose Rider Avatar
            </button>

            {isModalOpen && (
              <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
                <div className="glass-panel p-6 rounded-3xl max-w-sm w-full shadow-2xl animate-scale-in">
                  <h3 className="text-lg font-bold text-textMain mb-4 text-center">
                    Choose an Avatar
                  </h3>
                  <div className="grid grid-cols-3 gap-4 justify-items-center">
                    {avatars.map((url) => (
                      <img
                        key={url}
                        src={url}
                        alt="avatar"
                        onClick={() => {
                          setSelectedAvatar(url);
                          setIsModalOpen(false);
                        }}
                        className={`w-16 h-16 rounded-2xl cursor-pointer border-2 transition-all hover:scale-105 bg-background ${
                          selectedAvatar === url
                            ? "border-primary shadow-lg shadow-primary/25"
                            : "border-white/[0.08]"
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="mt-6 w-full py-2.5 bg-background hover:bg-surfaceElevated border border-white/[0.08] rounded-xl text-sm font-semibold text-textMain transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-textMuted mb-2">
                Full Name
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <User className="h-4 w-4 text-textMuted group-focus-within:text-primary transition-colors" />
                </div>
                <input
                  type="text"
                  {...register("name", {
                    required: "Name is required",
                    pattern: {
                      value: /^[A-Za-z\s]+$/,
                      message: "Name can only contain letters",
                    },
                  })}
                  placeholder="Alex Mercer"
                  className="block w-full pl-10 pr-3 py-3 border border-white/[0.08] bg-background/80 rounded-xl text-textMain placeholder:text-textMuted/50 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all text-sm"
                />
              </div>
              {errors.name && (
                <p className="mt-1.5 text-xs text-red-400">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-medium text-textMuted mb-2">
                Phone Number
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Phone className="h-4 w-4 text-textMuted group-focus-within:text-primary transition-colors" />
                </div>
                <input
                  type="tel"
                  {...register("phone", {
                    required: "Phone is required",
                    pattern: {
                      value: /^[0-9]{10}$/,
                      message: "Must be exactly 10 digits",
                    },
                  })}
                  placeholder="9876543210"
                  className="block w-full pl-10 pr-3 py-3 border border-white/[0.08] bg-background/80 rounded-xl text-textMain placeholder:text-textMuted/50 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all text-sm"
                />
              </div>
              {errors.phone && (
                <p className="mt-1.5 text-xs text-red-400">
                  {errors.phone.message}
                </p>
              )}
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-textMuted mb-2">
              Email Address
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Mail className="h-4 w-4 text-textMuted group-focus-within:text-primary transition-colors" />
              </div>
              <input
                type="email"
                {...register("email", { required: "Email is required" })}
                placeholder="rider@example.com"
                className="block w-full pl-10 pr-3 py-3 border border-white/[0.08] bg-background/80 rounded-xl text-textMain placeholder:text-textMuted/50 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-textMuted mb-2">
                Password
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-textMuted group-focus-within:text-primary transition-colors" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  {...register("password", {
                    required: "Password is required",
                    pattern: {
                      value: /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/,
                      message: "Min 8 chars, 1 uppercase, 1 number",
                    },
                  })}
                  placeholder="••••••••"
                  className="block w-full pl-10 pr-10 py-3 border border-white/[0.08] bg-background/80 rounded-xl text-textMain placeholder:text-textMuted/50 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-textMuted hover:text-textMain transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1.5 text-xs text-red-400">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-textMuted mb-2">
                Confirm Password
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-textMuted group-focus-within:text-primary transition-colors" />
                </div>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  {...register("confirmPassword", {
                    validate: (value) =>
                      value === password || "Passwords do not match",
                  })}
                  placeholder="••••••••"
                  className="block w-full pl-10 pr-10 py-3 border border-white/[0.08] bg-background/80 rounded-xl text-textMain placeholder:text-textMuted/50 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60 transition-all text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-textMuted hover:text-textMain transition-colors"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1.5 text-xs text-red-400">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center items-center gap-2 py-3.5 px-4 rounded-xl text-sm font-bold text-background bg-primary hover:bg-secondary shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >
            {isLoading ? (
              <Loader2 className="animate-spin h-5 w-5" />
            ) : (
              "Create Account"
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/[0.06] text-center text-sm text-textMuted relative z-10">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-primary hover:text-secondary transition-colors"
          >
            Log in here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
