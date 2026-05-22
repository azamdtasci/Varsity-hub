import React, { useState } from 'react';
import { Lock, Fingerprint, Eye, EyeOff, User, Activity, AlertCircle, Sparkles } from 'lucide-react';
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

    // Direct credentials login simulation
    if (studentId === '20241022') {
      onLogin(mockUsers.alex_rivera);
    } else if (studentId === '99991234') {
      onLogin(mockUsers.alex_carter);
    } else {
      // Simulate standard default student athlete profile for other entries
      onLogin({
        id: studentId,
        name: 'Guest Athlete',
        email: `${studentId}@varsity.edu`,
        role: 'athlete',
        avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB70MPikLTzWBqB4UepU0u3qnoXpBRe-xK3fprT5c-jvGXF-DgWZWLOPM4zKR1VSI1bQ6Gt5KG7QThE3ERajk-EccAzfc6vmwpyiRaw0i_D6w1rD1rgsLoWmzedgiQ4pSuoKLVkeU0T6V3i0pTPGLziWU5PZjTNnQNZ87JQzwffeTqiODKmZEoCv2pY19vECjx1YWUWsLouOBvqg4E9IJoLbl8G1CtX03X5rtO4BreNE6xN2BO-eGl9WjFZ1OvFdM0pOJ4Eb85xgh3x',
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
      {/* Decorative Blur Orbs */}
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
          v2.4.0
        </span>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex justify-center items-center px-margin-mobile z-10 my-6">
        <div className="w-full max-w-[460px] flex flex-col">
          {/* Identity Core Title */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary text-white rounded-2xl mb-4 custom-shadow animate-bounce-slow">
              <Sparkles size={32} />
            </div>
            <h1 className="font-extrabold text-[32px] text-primary tracking-tight mb-1">Welcome Back, Athlete</h1>
            <p className="text-on-surface-variant text-sm px-4">
              Sign in to access your training schedule, university facilities, and sports matches.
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
                      alert('Standard secure reset instructions sent to your registered university email domain.');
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
                Biometric Login
              </button>
            </form>

            {/* Quick Demo Assist Portal */}
            <div className="mt-6 pt-5 border-t border-outline-variant/40 bg-surface-container-low/50 rounded-xl p-3">
              <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-2.5 text-center flex items-center justify-center gap-1">
                <span>⚡</span> Quick Sandbox Entry
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleDemoClick('alex_rivera')}
                  className="flex flex-col items-center p-2 bg-surface-container-lowest hover:bg-primary/5 rounded-lg border border-outline-variant/30 hover:border-primary/50 text-left transition-colors cursor-pointer group"
                >
                  <span className="text-[11px] font-extrabold text-primary group-hover:underline">Alex Rivera</span>
                  <span className="text-[9px] text-outline font-semibold">Athlete Persona</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDemoClick('alex_carter')}
                  className="flex flex-col items-center p-2 bg-surface-container-lowest hover:bg-primary/5 rounded-lg border border-outline-variant/30 hover:border-primary/50 text-left transition-colors cursor-pointer group"
                >
                  <span className="text-[11px] font-extrabold text-primary group-hover:underline">Alex Carter</span>
                  <span className="text-[9px] text-outline font-semibold">Staff Manager</span>
                </button>
              </div>
            </div>
          </div>

          {/* Footer Footnote */}
          <div className="mt-4 text-center">
            <p className="text-xs text-on-surface-variant font-medium">
              Don't have an elite athletic account yet?{' '}
              <button 
                onClick={() => alert('New registrations must submit a valid athletic ID to the sports coordinator at Room 302.')} 
                className="font-bold text-secondary hover:underline underline-offset-2"
              >
                Contact Registrars
              </button>
            </p>
          </div>
        </div>
      </main>

      {/* Decorative Footer */}
      <footer className="text-center font-bold text-[10px] text-outline/50 z-10 max-w-[1280px] w-full mx-auto px-margin-mobile">
        © 2026 Varsity Athletics Association. All rights locked in.
      </footer>
    </div>
  );
}
