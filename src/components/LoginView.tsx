import React, { useState } from 'react';
import { Fingerprint, Eye, EyeOff, User, Activity, AlertCircle } from 'lucide-react';
import { User as UserType } from '../types';
import { mockUsers } from '../data';

interface LoginViewProps {
  onLogin: (user: UserType) => void;
}

export default function LoginView({ onLogin }: LoginViewProps) {
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId.trim()) {
      setError('Please enter your Student ID');
      return;
    }
    if (!password.trim()) {
      setError('Please enter your password');
      return;
    }

    // Demo login: any password is accepted
    if (studentId === '20241022') {
      onLogin(mockUsers.alex_rivera);
    } else if (studentId === '99991234') {
      onLogin(mockUsers.alex_carter);
    } else {
      // Any other ID signs in as a guest athlete
      onLogin({
        id: studentId,
        name: 'Guest Athlete',
        email: `${studentId}@varsity.edu`,
        role: 'athlete',
        avatarUrl: '/images/guest.jpg',
        totalBookings: 3,
        hoursThisWeek: 4,
        rewardPoints: 120,
        streakDays: 1,
        completionPercentage: 60,
        medicalCleared: true,
      });
    }
  };

  const handleDemoClick = (userKey: 'alex_rivera' | 'alex_carter') => {
    onLogin(mockUsers[userKey]);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between py-8 bg-surface-bright relative overflow-hidden transition-colors duration-300">
      {/* Background */}
      <div className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-50px] left-[-50px] w-[300px] h-[300px] bg-secondary/5 rounded-full blur-[80px] pointer-events-none"></div>
      
      {/* Subtle background dotted pattern */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.02]" 
        style={{
          backgroundImage: 'radial-gradient(#002b6d 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }}
      ></div>

      {/* Header Bar */}
      <header className="max-w-[1280px] w-full mx-auto px-margin-mobile flex justify-between items-center h-16 z-10">
        <div className="flex items-center gap-2">
          <Activity className="text-primary animate-pulse" size={26} />
          <span className="font-extrabold text-[24px] tracking-tight text-primary">Varsity Hub</span>
        </div>
        <span className="bg-surface-container text-on-surface-variant font-bold text-xs px-3 py-1 rounded-full border border-outline-variant/30">
          v1.0.0
        </span>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex justify-center items-center px-margin-mobile z-10 my-6">
        <div className="w-full max-w-[460px] flex flex-col">
          {/* Title */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary text-white rounded-2xl mb-4 custom-shadow animate-bounce-slow">
              <Activity size={32} />
            </div>
            <h1 className="font-extrabold text-[32px] text-primary tracking-tight mb-1">Welcome Back</h1>
            <p className="text-on-surface-variant text-sm px-4">
              Sign in to book sports facilities and join matches.
            </p>
          </div>

          {/* Form Card wrapper */}
          <div className="bg-surface-container-lowest p-6 md:p-8 rounded-2xl border border-outline-variant/30 custom-shadow">
            {error && (
              <div className="mb-4 p-3 bg-error-container/30 border border-error/20 rounded-lg flex items-center gap-2 text-error text-xs font-semibold">
                <AlertCircle size={14} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleManualSubmit} className="space-y-4">
              {/* Student ID */}
              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-xs text-on-surface" htmlFor="student-id">
                  Student ID
                </label>
                <div className="relative">
                  <input
                    id="student-id"
                    type="text"
                    value={studentId}
                    onChange={(e) => {
                      setStudentId(e.target.value);
                      setError('');
                    }}
                    placeholder="Enter your 8-digit ID"
                    className="w-full h-11 bg-surface-container-lowest border border-outline-variant rounded-xl pl-4 pr-10 text-sm font-medium focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:border-2 transition-all outline-none text-on-surface"
                  />
                  <User className="absolute right-3 top-1/2 -translate-y-1/2 text-outline" size={16} />
                </div>
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center">
                  <label className="font-bold text-xs text-on-surface" htmlFor="password">
                    Password
                  </label>
                  <a 
                    href="#forgot" 
                    onClick={(e) => {
                      e.preventDefault();
                      alert('Password reset is not available in this demo.');
                    }}
                    className="font-bold text-xs text-secondary hover:underline transition-all"
                  >
                    Forgot Password?
                  </a>
                </div>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError('');
                    }}
                    placeholder="••••••••"
                    className="w-full h-11 bg-surface-container-lowest border border-outline-variant rounded-xl pl-4 pr-10 text-sm font-medium focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:border-2 transition-all outline-none text-on-surface"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-primary outline-none"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Submit action */}
              <button
                type="submit"
                className="w-full h-12 bg-primary text-white font-bold text-sm rounded-xl cursor-pointer shadow-md hover:bg-primary-container transition-all hover:scale-[1.01] active:scale-[0.99]"
              >
                Sign In
              </button>

              {/* Divider element */}
              <div className="relative flex py-3 items-center">
                <div className="flex-grow border-t border-outline-variant"></div>
                <span className="flex-shrink mx-4 text-outline font-bold text-[10px] tracking-wider uppercase">OR</span>
                <div className="flex-grow border-t border-outline-variant"></div>
              </div>

              {/* Biometrics element */}
              <button
                type="button"
                onClick={() => {
                  setError('');
                  onLogin(mockUsers.alex_rivera);
                }}
                className="w-full h-11 border-2 border-primary/20 hover:border-primary text-primary font-bold text-sm rounded-xl flex items-center justify-center gap-2 hover:bg-surface-container-low transition-colors"
              >
                <Fingerprint size={16} />
                Biometric Login (demo)
              </button>
            </form>

            {/* Demo accounts */}
            <div className="mt-6 pt-5 border-t border-outline-variant/40 bg-surface-container-low/50 rounded-xl p-3">
              <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-2.5 text-center flex items-center justify-center gap-1">
                Demo accounts
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleDemoClick('alex_rivera')}
                  className="flex flex-col items-center p-2 bg-surface-container-lowest hover:bg-primary/5 rounded-lg border border-outline-variant/30 hover:border-primary/50 text-left transition-colors cursor-pointer group"
                >
                  <span className="text-[11px] font-extrabold text-primary group-hover:underline">Alex Rivera</span>
                  <span className="text-[9px] text-outline font-semibold">Athlete</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDemoClick('alex_carter')}
                  className="flex flex-col items-center p-2 bg-surface-container-lowest hover:bg-primary/5 rounded-lg border border-outline-variant/30 hover:border-primary/50 text-left transition-colors cursor-pointer group"
                >
                  <span className="text-[11px] font-extrabold text-primary group-hover:underline">Alex Carter</span>
                  <span className="text-[9px] text-outline font-semibold">Facility manager</span>
                </button>
              </div>
            </div>
          </div>

          {/* Footer Footnote */}
          <div className="mt-4 text-center">
            <p className="text-xs text-on-surface-variant font-medium">
              Don't have an account?{' '}
              <button 
                onClick={() => alert('Registration is not available in this demo.')} 
                className="font-bold text-secondary hover:underline underline-offset-2"
              >
                Contact us
              </button>
            </p>
          </div>
        </div>
      </main>

      {/* Decorative Footer */}
      <footer className="text-center font-bold text-[10px] text-outline/50 z-10 max-w-[1280px] w-full mx-auto px-margin-mobile">
        © 2026 Varsity Hub
      </footer>
    </div>
  );
}
