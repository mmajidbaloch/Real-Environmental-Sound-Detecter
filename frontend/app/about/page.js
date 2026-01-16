"use client";
import Logo from "@/components/Logo";
import { useState } from "react";
import Link from "next/link";

export default function AboutPage() {
      const [hoveredModel, setHoveredModel] = useState(null);
      const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    
  const team = [
    {
      name: "Muhammad Majid",
      role: "Project Lead",
      bio: "A dedicated student of Computer Science leading AI-based environmental sound deepfake detection and trained CNN+LSTM Hybrid Model.",
      icon: "👨"
    },
    {
      name: "Ameer Taimoor",
      role: "Audio Analysis",
      bio: "Helped in environmental audio analysis and trained Baseline LSTM Model",
      icon: "👨‍🏫"
    },
    
    {
      name: "Ali Parvaiz",
      role: "UI designer",
      bio: "Helped in Designing UI-UX of website, MFCC extraction and training Baseline CNN Model.",
      icon: "👨‍🏫"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-black to-black text-white overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-40 right-1/3 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }}></div>
      </div>
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-black via-black to-black backdrop-blur-2xl border-b border-cyan-500/30 shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo Section with Glow */}
            <Link href="/" className="flex items-center gap-4 group hover:opacity-90 transition-all duration-300">
              <div className="relative">
                <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-lg group-hover:bg-cyan-500/40 transition-all duration-300"></div>
                <Logo size="medium" />
              </div>
              <div className="hidden sm:flex flex-col gap-0.5">
                <h1 className="text-3xl font-black bg-gradient-to-r from-cyan-300 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  ESDD
                </h1>
                <p className="text-xs font-semibold text-cyan-400/80 tracking-widest">AUDIO FORENSICS</p>
              </div>
            </Link>

            {/* Desktop Navigation Menu with Glassmorphism */}
            <nav className="hidden md:flex items-center gap-2 bg-black/40 px-8 py-3 rounded-full border border-cyan-500/20 backdrop-blur-xl">
              <Link href="/">
                <button className="px-5 py-2 text-gray-300 hover:text-cyan-300 transition font-semibold text-sm relative group">
                  Home
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300"></span>
                </button>
              </Link>
              <div className="w-px h-6 bg-cyan-500/20"></div>
              <Link href="/about">
                <button className="px-5 py-2 text-gray-300 hover:text-cyan-300 transition font-semibold text-sm relative group">
                  About
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300"></span>
                </button>
              </Link>
            </nav>

            {/* Desktop CTA Button */}
            <Link href="/upload" className="hidden md:block">
              <button className="relative px-8 py-3 font-bold text-lg group overflow-hidden rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-cyan-500/50"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-500 translate-x-full group-hover:translate-x-0"></div>
                <span className="relative flex items-center gap-2 z-10">🚀 Launch</span>
              </button>
            </Link>

            {/* Mobile Hamburger Menu */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden relative w-10 h-10 flex flex-col justify-center items-center gap-1.5 group"
            >
              <span className={`w-6 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`w-6 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`w-6 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </button>
          </div>

          {/* Mobile Menu - Slide Down */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 animate-in fade-in slide-in-from-top-2">
              <div className="bg-black/50 border border-cyan-500/20 rounded-2xl backdrop-blur-xl p-4 space-y-3">
                <Link href="/">
                  <button className="w-full px-5 py-3 text-gray-300 hover:text-cyan-300 hover:bg-cyan-500/10 transition font-semibold rounded-lg text-sm">
                    🏠 Home
                  </button>
                </Link>
                <Link href="/about">
                  <button className="w-full px-5 py-3 text-gray-300 hover:text-cyan-300 hover:bg-cyan-500/10 transition font-semibold rounded-lg text-sm">
                    ℹ️ About
                  </button>
                </Link>
                <Link href="/upload">
                  <button className="w-full px-5 py-3 text-white font-semibold rounded-lg text-sm bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 transition">
                    🚀 Launch App
                  </button>
                </Link>
              </div>
            </nav>
          )}
        </div>

        {/* Animated top border accent */}
        <div className="h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
      </header>
      
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-3 py-12">
          <div className="text-center mb-16">
            <h2 className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500 bg-clip-text text-transparent leading-tight">
              About ESDD
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Pioneering the Future of Audio Security Through Advanced AI
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-4xl font-bold mb-6 text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text">
                Our Mission
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-4">
                The Environmental Sound Deepfake Detection (ESDD) system represents a breakthrough in audio authentication technology. 
                Our mission is to create a world where audio content can be trusted, where environmental sounds are verified, and where 
                the proliferation of sophisticated deepfakes is actively countered with cutting-edge AI technology.
              </p>
              <p className="text-gray-400 leading-relaxed mb-4">
                With the rapid advancement of generative AI, deepfake audio has become increasingly difficult to distinguish from authentic recordings. 
                ESDD tackles this critical challenge by combining multiple deep learning architectures into a powerful ensemble system that can 
                identify manipulated audio with exceptional accuracy.
              </p>
              <p className="text-gray-400 leading-relaxed">
                We believe that trustworthy technology and transparent AI are essential in building a safer digital future.
              </p>
            </div>
            <div className="bg-gradient-to-br from-black/30 to-black/20 border border-cyan-500/30 rounded-2xl p-8 backdrop-blur-sm">
              <div className="space-y-6">
                <div className="bg-black/60 p-6 rounded-xl border border-cyan-500/20">
                  <h4 className="text-cyan-400 font-bold mb-2 flex items-center gap-2">
                    <span className="text-2xl">🎯</span> Vision
                  </h4>
                  <p className="text-gray-300 text-sm">
                    To become the world's most reliable audio authentication system, trusted by institutions, creators, and security professionals globally.
                  </p>
                </div>
                <div className="bg-black/40 p-6 rounded-xl border border-blue-500/20">
                  <h4 className="text-blue-400 font-bold mb-2 flex items-center gap-2">
                    <span className="text-2xl">💡</span> Core Value
                  </h4>
                  <p className="text-gray-300 text-sm">
                    Integrity through innovation. We combine state-of-the-art machine learning with rigorous validation to ensure accuracy you can rely on.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technology Section */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <h3 className="text-4xl font-bold text-center mb-12 text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text">
            Our Technology
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "🧠",
                title: "Ensemble Learning",
                desc: "4 complementary deep learning models working in perfect harmony for maximum accuracy"
              },
              {
                icon: "📊",
                title: "MFCC Analysis",
                desc: "Advanced Mel-Frequency Cepstral Coefficient extraction for precise acoustic feature detection"
              },
              {
                icon: "⚡",
                title: "Real-Time Processing",
                desc: "Lightning-fast inference capabilities enabling instant deepfake detection"
              },
              {
                icon: "🔐",
                title: "Production-Grade",
                desc: "Enterprise-level security and reliability tested on 11,324+ audio samples"
              }
            ].map((item, i) => (
              <div key={i} className="bg-gradient-to-br from-slate-800/50 to-black/50 border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-400/50 transition">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h4 className="font-bold text-lg mb-2 text-cyan-300">{item.title}</h4>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <h3 className="text-4xl font-bold text-center mb-12 text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text">
            Meet Our Team
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div key={i} className="group">
                <div className="bg-gradient-to-br from-slate-800/50 to-black/50 border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-400/50 transition h-full">
                  <div className="text-5xl mb-4">{member.icon}</div>
                  <h4 className="text-xl font-bold text-cyan-300 mb-1">{member.name}</h4>
                  <p className="text-blue-400 font-semibold text-sm mb-4">{member.role}</p>
                  <p className="text-gray-400 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Research Section */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <h3 className="text-4xl font-bold text-center mb-12 text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text">
            Research & Development
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-2xl p-8">
              <div className="text-4xl mb-4">📚</div>
              <h4 className="text-2xl font-bold mb-4 text-cyan-300">Research Focus</h4>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-1">✓</span>
                  <span>Deep neural network architectures for audio classification</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-1">✓</span>
                  <span>Ensemble methods for improved robustness</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-1">✓</span>
                  <span>Audio preprocessing and feature extraction optimization</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-2xl p-8">
              <div className="text-4xl mb-4">🎓</div>
              <h4 className="text-2xl font-bold mb-4 text-purple-300">Academic Background</h4>
            <ul className="space-y-3 text-gray-300">
        <li className="flex items-start gap-3">
          <span className="text-purple-400 mt-1">✓</span>
          <span>Computer Science students currently in 3rd semester specializing in AI foundations</span>
        </li>
        <li className="flex items-start gap-3">
         <span className="text-purple-400 mt-1">✓</span>
          <span> Engaged in research under academic mentorship and collaborative learning</span>
        </li>
        <li className="flex items-start gap-3">
          <span className="text-purple-400 mt-1">✓</span>
          <span>Building early-stage machine learning models with peer-reviewed evaluation practices</span>
        </li>
      </ul>
            </div>

            <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-2xl p-8">
              <div className="text-4xl mb-4">🔬</div>
              <h4 className="text-2xl font-bold mb-4 text-green-300">Performance Metrics</h4>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-3">
                  <span className="text-green-400 mt-1">✓</span>
                  <span>85-90% accuracy on ensemble predictions</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400 mt-1">✓</span>
                  <span>Validated on 11,324 real-world audio samples</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-400 mt-1">✓</span>
                  <span>Robust performance across all audio types</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Key Facts */}
        <section className="max-w-7xl mx-auto px-6 py-16">
          <div className="bg-gradient-to-r from-black via-slate-900 to-black border border-cyan-500/30 rounded-3xl p-12">
            <h3 className="text-3xl font-bold text-center mb-12 text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text">
              Key Achievements
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-5xl font-black text-cyan-400 mb-2">11,324</div>
                <p className="text-gray-300">Audio Samples Trained</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-black text-blue-400 mb-2">4</div>
                <p className="text-gray-300">Advanced Models</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-black text-purple-400 mb-2">88%</div>
                <p className="text-gray-300">Avg Accuracy Rate</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-black text-green-400 mb-2">24/7</div>
                <p className="text-gray-300">Available Detection</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/50 rounded-3xl p-12 text-center">
            <h3 className="text-4xl font-bold mb-4 text-white">
              Experience Our Technology
            </h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Try ESDD today and discover why we're the leading solution for environmental audio deepfake detection.
            </p>
            <Link href="/upload">
              <button className="px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-xl font-bold text-lg transition transform hover:scale-105 active:scale-95 shadow-lg shadow-cyan-500/50">
                Start Detection Now →
              </button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
