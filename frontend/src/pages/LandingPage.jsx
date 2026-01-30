import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import RotatingEarth from '@/components/ui/WireframeDottedGlobe';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-black/50 backdrop-blur-md border-b border-green-900/30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-linear-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg shadow-green-500/30 group-hover:shadow-green-500/50 transition-shadow">
              <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
              </svg>
            </div>
            <span className="text-xl font-bold bg-linear-to-r from-green-400 to-green-300 bg-clip-text text-transparent">
              TechVanza
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-gray-400 hover:text-green-400 transition-colors text-sm font-medium">
              About
            </a>
            <a href="#features" className="text-gray-400 hover:text-green-400 transition-colors text-sm font-medium">
              Features
            </a>
            <a href="#how-it-works" className="text-gray-400 hover:text-green-400 transition-colors text-sm font-medium">
              How It Works
            </a>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="text-gray-300 hover:text-green-400 transition-colors text-sm font-medium px-4 py-2"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="relative px-5 py-2.5 text-sm font-semibold text-black bg-linear-to-r from-green-400 to-green-500 rounded-full hover:from-green-300 hover:to-green-400 transition-all shadow-lg shadow-green-500/30 hover:shadow-green-500/50"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <div className="z-10 pt-16 lg:pt-0">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30 mb-8">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-green-400 text-sm font-medium">Sustainable Future</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              <span className="block text-white">Reuse.</span>
              <span className="block bg-linear-to-r from-green-400 via-green-300 to-emerald-400 bg-clip-text text-transparent">Reduce.</span>
              <span className="block text-white">Recycle.</span>
            </h1>

            {/* Subtext */}
            <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-8 max-w-lg">
              Join the circular economy revolution. Connect waste generators with recyclers and manufacturers to build a cleaner, greener future through innovative technology.
            </p>

            {/* Stats Row */}
            <div className="flex flex-wrap gap-8 mb-10">
              <div className="text-center">
                <p className="text-3xl font-bold text-green-400">50K+</p>
                <p className="text-gray-500 text-sm">Active Users</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-green-400">10M+</p>
                <p className="text-gray-500 text-sm">Kg Recycled</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-green-400">200+</p>
                <p className="text-gray-500 text-sm">Cities</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/register')}
                className="group relative px-8 py-4 text-base font-semibold text-black bg-linear-to-r from-green-400 to-green-500 rounded-full hover:from-green-300 hover:to-green-400 transition-all shadow-xl shadow-green-500/30 hover:shadow-green-500/50 hover:scale-105"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Get Started
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </button>
              
              <button
                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 text-base font-semibold text-green-400 border-2 border-green-500/50 rounded-full hover:border-green-400 hover:bg-green-500/10 transition-all"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Right Side - Globe */}
          <div className="relative flex items-center justify-center lg:justify-end">
            {/* Background glow effects */}
            <div className="absolute w-125 h-125 bg-green-500/20 rounded-full blur-[100px] animate-pulse"></div>
            <div className="absolute w-75 h-75 bg-green-400/10 rounded-full blur-[60px] animate-pulse" style={{ animationDelay: '1s' }}></div>
            
            {/* Globe Container */}
            <div className="relative z-10">
              <RotatingEarth width={550} height={550} className="drop-shadow-2xl" />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-gray-500 text-xs font-medium">Scroll to explore</span>
          <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </main>

      {/* Features Section */}
      <section id="features" className="py-24 bg-linear-to-b from-black via-green-950/10 to-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-linear-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                Three Stakeholders,
              </span>
              <br />
              <span className="text-white">One Ecosystem</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Our platform connects waste generators, recyclers, and manufacturers in a seamless circular economy.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Waste Generators */}
            <div className="group p-8 rounded-3xl bg-linear-to-b from-green-900/20 to-transparent border border-green-500/20 hover:border-green-500/50 transition-all hover:scale-105">
              <div className="w-16 h-16 rounded-2xl bg-green-500/20 flex items-center justify-center mb-6 group-hover:bg-green-500/30 transition-colors">
                <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Waste Generators</h3>
              <p className="text-gray-400 mb-4">
                List your waste materials and connect with verified recyclers. Turn your waste into value while contributing to a sustainable future.
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                  Easy waste listing
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                  Fair pricing suggestions
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                  Pickup scheduling
                </li>
              </ul>
            </div>

            {/* Recyclers */}
            <div className="group p-8 rounded-3xl bg-linear-to-b from-green-900/20 to-transparent border border-green-500/20 hover:border-green-500/50 transition-all hover:scale-105">
              <div className="w-16 h-16 rounded-2xl bg-green-500/20 flex items-center justify-center mb-6 group-hover:bg-green-500/30 transition-colors">
                <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Recyclers</h3>
              <p className="text-gray-400 mb-4">
                Access a steady supply of materials from generators. Process and sell to manufacturers at competitive prices.
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                  Browse available materials
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                  Efficient pickup management
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                  Sell processed materials
                </li>
              </ul>
            </div>

            {/* Manufacturers */}
            <div className="group p-8 rounded-3xl bg-linear-to-b from-green-900/20 to-transparent border border-green-500/20 hover:border-green-500/50 transition-all hover:scale-105">
              <div className="w-16 h-16 rounded-2xl bg-green-500/20 flex items-center justify-center mb-6 group-hover:bg-green-500/30 transition-colors">
                <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Manufacturers</h3>
              <p className="text-gray-400 mb-4">
                Source quality recycled materials for your production. Post requirements and get competitive quotes from recyclers.
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                  Post material requirements
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                  Verified recycler network
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                  Quality assurance
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              How It <span className="bg-linear-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">Works</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Simple, efficient, and sustainable - our platform makes recycling easy for everyone.
            </p>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-green-500/50 to-transparent -translate-y-1/2"></div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: '01', title: 'Sign Up', desc: 'Create your account and choose your role in the ecosystem' },
                { step: '02', title: 'List or Browse', desc: 'Post your materials or browse available waste listings' },
                { step: '03', title: 'Connect', desc: 'Match with verified partners and negotiate fair deals' },
                { step: '04', title: 'Transact', desc: 'Complete secure transactions and track your impact' },
              ].map((item, index) => (
                <div key={index} className="relative text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-linear-to-br from-green-400 to-green-600 flex items-center justify-center mb-6 shadow-lg shadow-green-500/30 relative z-10">
                    <span className="text-2xl font-bold text-black">{item.step}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-linear-to-b from-green-950/30 to-black">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Make a <span className="bg-linear-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">Difference</span>?
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Join thousands of users who are already contributing to a sustainable future. Start your journey today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigate('/register')}
              className="px-10 py-4 text-lg font-semibold text-black bg-linear-to-r from-green-400 to-green-500 rounded-full hover:from-green-300 hover:to-green-400 transition-all shadow-xl shadow-green-500/30 hover:shadow-green-500/50 hover:scale-105"
            >
              Get Started Free
            </button>
            <button
              onClick={() => navigate('/login')}
              className="px-10 py-4 text-lg font-semibold text-green-400 border-2 border-green-500/50 rounded-full hover:border-green-400 hover:bg-green-500/10 transition-all"
            >
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-black border-t border-green-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-linear-to-br from-green-400 to-green-600 flex items-center justify-center">
                <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                </svg>
              </div>
              <span className="text-lg font-bold text-white">TechVanza</span>
            </div>
            <p className="text-gray-500 text-sm">
              © 2026 TechVanza. Building a sustainable future.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-500 hover:text-green-400 transition-colors text-sm">Privacy</a>
              <a href="#" className="text-gray-500 hover:text-green-400 transition-colors text-sm">Terms</a>
              <a href="#" className="text-gray-500 hover:text-green-400 transition-colors text-sm">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
