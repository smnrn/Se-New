import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Lock, User, Eye, EyeOff, LogIn } from "lucide-react";
import shieldLogo from "figma:asset/7f3903323aa5c33f1926c704449e10e613df3397.png";

interface LoginPageProps {
  onLogin: (username: string, password: string, role: string) => void;
  onBackToLanding: () => void;
}

export function LoginPage({ onLogin, onBackToLanding }: LoginPageProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Mock authentication - Replace with actual API call in production
  const handleLogin = async () => {
    setError("");
    
    if (!username.trim()) {
      setError("Please enter your username");
      return;
    }
    
    if (!password.trim()) {
      setError("Please enter your password");
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Production API authentication with PostgreSQL backend
      const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';
      
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: username.trim(),
          password: password.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Invalid username or password');
        setIsLoading(false);
        return;
      }

      // Store authentication token and user data
      localStorage.setItem('auth_token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      if (data.user.role === 'applicant') {
        localStorage.setItem('currentApplicantId', data.user.applicant_id);
      }
      
      // Call onLogin with role
      onLogin(username, password, data.user.role);
      setIsLoading(false);
    } catch (error) {
      console.error('Login error:', error);
      setError('Unable to connect to server. Please ensure the backend is running and try again.');
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isLoading) {
      handleLogin();
    }
  };

  return (
    <div 
      className="relative w-full h-screen overflow-hidden flex items-center justify-center"
      style={{ backgroundImage: "linear-gradient(162.327deg, rgb(243, 243, 230) 8.0864%, rgb(238, 205, 92) 91.914%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}
    >
      {/* Back Button */}
      <button
        onClick={onBackToLanding}
        className="absolute left-8 top-8 bg-white/80 hover:bg-white px-6 py-3 rounded-full shadow-lg transition-all duration-300 font-['Arimo:Bold',sans-serif] text-[#1d1912] z-10"
      >
        ← Back to Home
      </button>

      {/* Centered Content Container */}
      <div className="flex items-center justify-center gap-20">
        {/* Left Section - White Container with Login Form */}
        <div className="relative">
          {/* White Container Background */}
          <div className="bg-[rgb(255,255,255)] opacity-80 rounded-[16px] h-[580px] w-[500px] shadow-2xl" />

          {/* Content Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-12">
            {/* Login Icon */}
            <div className="w-20 h-20 bg-gradient-to-br from-[#d2a63c] to-[#c9a04d] rounded-full flex items-center justify-center mb-6 shadow-lg">
              <LogIn className="w-10 h-10 text-white" />
            </div>

            {/* LOGIN Title */}
            <p className="font-['Arimo:Bold_Italic',sans-serif] italic leading-[40px] text-[40px] text-black text-center text-nowrap whitespace-pre font-bold">
              LOGIN
            </p>

            {/* Subtitle */}
            <p className="font-['Arimo:Italic',sans-serif] font-normal italic leading-[24px] text-[16px] text-black text-center mt-2 w-[420px]">
              Access your account to manage your application or access the system
            </p>

            {/* Username Input */}
            <div className="flex flex-col gap-2 mt-8 w-[420px]">
              <label className="font-['Arimo:Bold',sans-serif] text-base text-[#1d1912] flex items-center gap-2">
                <User className="w-5 h-5 text-[#d2a63c]" />
                Username
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setError("");
                  }}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter your username"
                  disabled={isLoading}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-full focus:border-[#d2a63c] focus:outline-none font-['Arimo:Regular',sans-serif] text-base transition-colors disabled:opacity-50"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="flex flex-col gap-2 mt-5 w-[420px]">
              <label className="font-['Arimo:Bold',sans-serif] text-base text-[#1d1912] flex items-center gap-2">
                <Lock className="w-5 h-5 text-[#d2a63c]" />
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter your password"
                  disabled={isLoading}
                  className="w-full px-4 py-3 pr-12 border-2 border-gray-300 rounded-full focus:border-[#d2a63c] focus:outline-none font-['Arimo:Regular',sans-serif] text-base transition-colors disabled:opacity-50"
                />
                <button
                  type="button"
                  className="absolute right-4 top-3 text-gray-500 hover:text-gray-700 disabled:opacity-50"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 w-[420px] mt-4">
                <p className="font-['Arimo:Regular',sans-serif] text-sm text-red-600 text-center">{error}</p>
              </div>
            )}

            {/* Login Button */}
            <button
              onClick={handleLogin}
              disabled={isLoading}
              className="bg-[#c9a04c] hover:bg-[#bb9325] box-border content-stretch flex flex-col h-[50px] items-center justify-center rounded-[25px] mt-6 w-[420px] transition-all duration-300 relative shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <p className="font-['Arimo:Bold',sans-serif] font-bold leading-[24px] text-[20px] text-black text-center">
                {isLoading ? "Logging in..." : "Login"}
              </p>
            </button>

            {/* Info Message */}
            <div className="bg-[#f3f3e6] border border-[#d2a63c] rounded-lg p-3 w-[420px] mt-4">
              <p className="font-['Arimo:Italic',sans-serif] italic text-xs text-[#1d1912] text-center">
                Use your assigned credentials to access the system
              </p>
            </div>
          </div>
        </div>

        {/* Right Section - Logo and Company Name */}
        <div className="flex flex-col items-center">
          {/* Shield Logo */}
          <img 
            alt="Jamila & Co. Security Services Shield Logo" 
            className="w-[280px] h-[280px] object-contain pointer-events-none" 
            src={shieldLogo} 
          />

          {/* Company Name */}
          <p className="font-['Scada:Bold',sans-serif] leading-[70px] not-italic text-[48px] text-black text-center text-nowrap mt-4 whitespace-pre">
            Jamila & Co. Security
          </p>
          <p className="font-['Scada:Bold_Italic',sans-serif] italic leading-[70px] text-[48px] text-black text-center w-[300px]">
            Services, Inc.
          </p>
        </div>
      </div>
    </div>
  );
}