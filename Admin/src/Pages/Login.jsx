import React, { useState, useEffect } from "react";
import InputBox from "../Components/InputBox";
import Button from "../Components/Button";
import { User as UserIcon, Lock, Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import useAuth from "../hooks/useAuth";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // Add this state
  const navigate = useNavigate();
  const { login } = useAuth();

  // ✅ Check if user is already authenticated on component mount
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (token) {
      navigate("/dashboard", { replace: true });
    }
  }, [navigate]);

  /**
   * Handle login form submission
   * Currently bypasses actual authentication for demo purposes
   */
  const handleLogin = async () => {
    if (!email) {
      toast.error("email is required");
      return;
    }
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }
    setLoading(true);
    const res = await login({ email: email, password });
    if (res.success) {
      toast.success("Login Successful! Redirecting...");
      setTimeout(() => navigate("/dashboard"), 600);
    } else {
      toast.error(res.message || "Invalid credentials");
    }
    setLoading(false);
  };

  // Add this function to handle enter key press
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  return (
    <div className="relative flex justify-center items-center min-h-screen bg-pink-100 px-4">
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          style: {
            background: "#ffffff",
            color: "#334155",
            border: "1px solid #e2e8f0",
            borderRadius: "16px",
            boxShadow:
              "0 25px 50px -12px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(0, 0, 0, 0.02)",
            fontWeight: "500",
          },
        }}
      />

      {/* Modern floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-40 left-60 w-40 h-20 bg-green-300 rounded-2xl shadow-lg opacity-60"
        />
        <motion.div
          animate={{
            y: [0, -10, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-1/3 left-72 w-32 h-12 bg-red-700 rounded-full shadow-sm opacity-50"
        />
        <motion.div
          animate={{
            y: [0, 15, 0],
            rotate: [0, -3, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-60 right-56 w-36 h-26 bg-slate-800 rounded-xl shadow-md opacity-40"
        />
        <motion.div
          animate={{
            y: [0, -10, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute top-1/6 right-92 w-12 h-42 bg-blue-700 rounded-full shadow-sm opacity-50"
        />
      </div>

      {/* Main login container */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 0.5,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative w-full max-w-md z-10"
      >
        <motion.div
          whileHover={{ y: -2 }}
          transition={{ duration: 0.2 }}
          className="bg-white/80 rounded-3xl shadow-xl border border-slate-800 p-8 backdrop-blur-sm"
        >
          {/* Logo section */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 20,
              delay: 0.1,
            }}
            className="flex justify-center mb-8"
          >
            <motion.div
              whileHover={{ scale: 1.05, rotate: 2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400 }}
              className="relative"
            >
              <motion.div
                // animate={{ y: [0, -6, 0], rotate: [0, 1.5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className=""
              >
                <motion.img
                  src={logo}
                  alt="LittleLand"
                  className="w-58 h-48 sm:w-66 sm:h-56 -mb-15 object-contain rounded-xl"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Header text */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">
              {"Welcome back"}
            </h1>
            <p className="text-slate-600 text-base font-medium">
              {"Sign in to your LittleLand account"}
            </p>
          </motion.div>

          {/* Form inputs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="space-y-6"
          >
            <div className="relative">
              <InputBox
                label={"Email"}
                type="text"
                placeholder={
                  "Enter your email"
                }
                icon={<UserIcon className="w-5 h-5 text-slate-400" />}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="transition-all duration-200 focus-within:scale-[1.01]"
                required
              />
            </div>

            <div className="relative">
              <InputBox
                label={"Password"}
                type={showPassword ? "text" : "password"}
                placeholder={"Enter your password"}
                icon={<Lock className="w-5 h-5 text-slate-400" />}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={handleKeyPress}
                className="transition-all duration-200 focus-within:scale-[1.01]"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[38px] text-slate-400 hover:text-slate-600"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
          </motion.div>

          {/* Login button */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="mt-8"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <Button
                text={
                  loading
                    ? "Signing in..."
                    : "Sign in"
                }
                onClick={handleLogin}
                disabled={loading}
                loading={loading}
                variant="primary"
                size="lg"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-0"
              />
            </motion.div>
          </motion.div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="mt-8 text-center"
          >
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
