'use client';

import { useState, FormEvent } from 'react';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSignIn, setShowSignIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
    alert(`Searching for: ${searchQuery} (This is a demo)`);
  };

  const handleSignIn = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login - replace with your actual auth logic
    setTimeout(() => {
      console.log('Login attempt:', { username, password });
      alert(`Welcome, ${username}! (This is a demo)`);
      setIsLoading(false);
      setShowSignIn(false);
    }, 1500);
  };

  return (
    <>
      {/* Hero Section with Background Image Provision */}
      <div className="hero-section min-h-screen flex items-center justify-center relative">
        {/* Background Image Container - Add your image here later */}
        <div className="hero-bg-image" />
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Header with Logo and Sign In */}
        <header className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-20">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center shadow-lg">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-white">RentSpace</h1>
          </div>
          
          <button
            onClick={() => setShowSignIn(true)}
            className="btn btn-primary"
          >
            Sign In
          </button>
        </header>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto fade-in-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-12">
            Start your journey to finding the<br />perfect place to call home
          </h2>
          
          <p className="text-base sm:text-lg text-white/90 mb-10">
            Explore our wide range of rental properties tailored to fit your lifestyle and needs!
          </p>
        </div>

        {/* Stats Section at Bottom */}
        <div className="absolute w-full bottom-12 inset-x-0 z-10">
          <div className="w-full mx-auto px-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
              {[
                { icon: '🏠', value: '10K+', label: 'Properties' },
                { icon: '⚡', value: '50K+', label: 'Happy Renters' },
                { icon: '💰', value: '100+', label: 'Cities' },
                { icon: '🛡️', value: '24/7', label: 'Support' }
              ].map((stat, idx) => (
                <div key={idx} className="stat-card">
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-white/80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sign In Modal */}
      {showSignIn && (
        <div className="modal-overlay" onClick={() => setShowSignIn(false)}>
          <div className="modal-content glass-card" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowSignIn(false)}
              className="modal-close"
              aria-label="Close modal"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="space-y-6">
              {/* Form Header */}
              <div className="space-y-2">
                <h3 className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
                  Welcome Back
                </h3>
                <p style={{ color: 'var(--text-secondary)' }}>
                  Sign in to explore amazing rental properties
                </p>
              </div>

              {/* Sign In Form */}
              <form onSubmit={handleSignIn} className="space-y-5">
                <div className="space-y-2 mb-6">
                  <label 
                    htmlFor="username" 
                    className="block text-sm font-medium "
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Username
                  </label>
                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your username"
                    className="input-field"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label 
                    htmlFor="password" 
                    className="block text-sm font-medium "
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Password
                  </label>
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="input-field"
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn btn-primary w-full text-lg"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Signing in...
                    </span>
                  ) : (
                    'Sign In'
                  )}
                </button>
              </form>

              {/* Sign Up Link */}
              <div className="text-center pt-4 border-t" style={{ borderColor: 'var(--border-color)' }}>
                <p style={{ color: 'var(--text-secondary)' }}>
                  Don't have an account?{' '}
                  <a 
                    href="#" 
                    className="font-semibold hover:underline"
                    style={{ color: 'var(--primary-600)' }}
                  >
                    Sign up free
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
