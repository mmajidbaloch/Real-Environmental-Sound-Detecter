"use client";
import Link from "next/link";
import { useState } from "react";
import Logo from "@/components/Logo";

export default function Home() {
  const [hoveredModel, setHoveredModel] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const models = [
    {
      id: 1,
      name: "Baseline CNN",
      icon: "🧠",
      description: "Fast & Lightweight",
      accuracy: "78-82%",
      speed: "Fastest",
      features: ["Real-time inference", "2 Conv layers", "Optimal for speed"],
      color: "from-blue-500/20 to-cyan-500/20",
      borderColor: "border-blue-500/50"
    },
    {
      id: 2,
      name: "Baseline LSTM",
      icon: "⏱️",
      description: "Temporal Analysis",
      accuracy: "80-85%",
      speed: "Medium",
      features: ["Captures sequences", "2 LSTM layers", "Time-aware detection"],
      color: "from-purple-500/20 to-pink-500/20",
      borderColor: "border-purple-500/50"
    },
    {
      id: 3,
      name: "Hybrid CNN+LSTM Model",
      icon: "🚀",
      description: "Advanced Deep",
      accuracy: "85-90%",
      speed: "Balanced",
      features: ["Deep CNN", "Batch normalization", "Highest accuracy"],
      color: "from-orange-500/20 to-red-500/20",
      borderColor: "border-orange-500/50"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-black text-white overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }}></div>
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

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-7xl md:text-8xl font-black mb-6 bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500 bg-clip-text text-transparent leading-tight">
            Environmental Sound<br />Deepfake Detection
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Advanced AI-powered system for detecting manipulated and artificially generated environmental audio. 
            Utilizing an ensemble of 4 cutting-edge deep learning models to identify deepfakes with exceptional accuracy and confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/upload">
              <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-xl font-bold text-lg transition transform hover:scale-105 active:scale-95 shadow-lg shadow-cyan-500/50">
                🚀 Start Detection
              </button>
            </Link>
            <button className="px-8 py-4 border border-cyan-500/50 hover:border-cyan-400 rounded-xl font-bold text-lg transition transform hover:scale-105 active:scale-95 hover:bg-cyan-500/10">
              📖 Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-4xl font-bold text-center mb-12 text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text">
          Why Choose ESDD?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: "🎯", title: "High Accuracy", desc: "85-90% detection rate with ensemble models" },
            { icon: "⚡", title: "Lightning Fast", desc: "Real-time analysis in milliseconds" },
            { icon: "🔐", title: "Reliable", desc: "Production-grade security & robustness" },
            { icon: "📊", title: "Detailed Reports", desc: "Visual analysis & confidence scores" }
          ].map((feature, i) => (
            <div key={i} className="bg-gradient-to-br from-black/40 to-slate-900/40 border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-400/50 transition group">
              <div className="text-4xl mb-3 group-hover:scale-110 transition">{feature.icon}</div>
              <h4 className="font-bold text-lg mb-2 text-cyan-300">{feature.title}</h4>
              <p className="text-gray-400 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Models Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-4xl font-bold text-center mb-4 text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text">
          Powerful Model Ensemble
        </h3>
        <p className="text-center text-gray-400 max-w-2xl mx-auto mb-12">
          Our system combines 4 state-of-the-art deep learning architectures. Each model specializes in different aspects 
          of audio analysis, working together to provide the most accurate deepfake detection available.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ">
          {models.map((model) => (
            <div
              key={model.id}
              onMouseEnter={() => setHoveredModel(model.id)}
              onMouseLeave={() => setHoveredModel(null)}
              className={`bg-gradient-to-br ${model.color} border ${model.borderColor} rounded-2xl p-6 transition-all duration-300 backdrop-blur-sm ${
                hoveredModel === model.id ? "scale-105 shadow-2xl" : "hover:scale-102"
              }`}
            >
              <div className="text-5xl mb-4">{model.icon}</div>
              <h4 className="text-xl font-bold mb-1 text-white">{model.name}</h4>
              <p className="text-sm text-gray-300 mb-4">{model.description}</p>
              
              <div className="space-y-3 mb-4 p-3 bg-black/40 rounded-lg">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Accuracy:</span>
                  <span className="font-bold text-cyan-300">{model.accuracy}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Speed:</span>
                  <span className="font-bold text-green-300">{model.speed}</span>
                </div>
              </div>

              <div className="space-y-2">
                {model.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-gray-300">
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Ensemble Info */}
        <div className="mt-12 bg-gradient-to-r from-black/30 to-black/20 border border-cyan-500/30 rounded-2xl p-8">
          <div className="flex items-start gap-4">
            <div className="text-4xl">🎪</div>
            <div>
              <h4 className="text-2xl font-bold text-cyan-300 mb-2">Ensemble Mode (Recommended)</h4>
              <p className="text-gray-300 mb-4">
                All 4 models work together to analyze your audio. Our system averages their predictions and returns the highest confidence score, 
                ensuring the most reliable deepfake detection. This ensemble approach reduces overfitting and provides professional-grade results that 
                surpass any single model's performance.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div className="bg-black/50 p-3 rounded-lg">
                  <p className="text-gray-400">Expected Accuracy</p>
                  <p className="text-xl font-bold text-green-400">85-90%</p>
                </div>
                <div className="bg-black/50 p-3 rounded-lg">
                  <p className="text-gray-400">Processing Speed</p>
                  <p className="text-xl font-bold text-blue-400">~2-3s</p>
                </div>
                <div className="bg-black/50 p-3 rounded-lg">
                  <p className="text-gray-400">Robustness</p>
                  <p className="text-xl font-bold text-purple-400">Maximum</p>
                </div>
                <div className="bg-black/50 p-3 rounded-lg">
                  <p className="text-gray-400">Best For</p>
                  <p className="text-xl font-bold text-cyan-400">Production</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dataset & Training Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-4xl font-bold text-center mb-12 text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text">
          Advanced Training & Dataset
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-black/30 to-slate-900/30 border border-cyan-500/20 rounded-2xl p-8">
            <div className="text-4xl mb-4">📊</div>
            <h4 className="text-xl font-bold mb-2 text-cyan-300">Comprehensive Dataset</h4>
            <p className="text-gray-400 mb-4">Trained on 11,324 carefully curated environmental sound samples</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Real Audio:</span>
                <span className="font-bold text-green-400">5,740 samples</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Fake Audio:</span>
                <span className="font-bold text-red-400">5,584 samples</span>
              </div>
              <div className="w-full bg-gray-700/50 h-2 rounded-full mt-3 overflow-hidden">
                <div className="bg-gradient-to-r from-green-400 to-red-400 h-full" style={{width: "100%"}}></div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-black/30 to-slate-900/30 border border-cyan-500/20 rounded-2xl p-8">
            <div className="text-4xl mb-4">⚙️</div>
            <h4 className="text-xl font-bold mb-2 text-cyan-300">Training Configuration</h4>
            <p className="text-gray-400 mb-4">Optimized hyperparameters for maximum performance</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Batch Size:</span>
                <span className="font-bold text-blue-400">8</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Epochs:</span>
                <span className="font-bold text-blue-400">20</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Feature:</span>
                <span className="font-bold text-blue-400">MFCC (40)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Split:</span>
                <span className="font-bold text-blue-400">70/15/15</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-black/30 to-slate-900/30 border border-cyan-500/20 rounded-2xl p-8">
            <div className="text-4xl mb-4">🎯</div>
            <h4 className="text-xl font-bold mb-2 text-cyan-300">Performance Metrics</h4>
            <p className="text-gray-400 mb-4">Expected validation accuracy across all models</p>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span>CNN:</span>
                <div className="flex-1 mx-2 bg-gray-700/50 h-2 rounded overflow-hidden">
                  <div className="bg-cyan-400 h-full" style={{width: "80%"}}></div>
                </div>
                <span className="font-bold text-cyan-400 w-10">82%</span>
              </div>
              <div className="flex items-center justify-between">
                <span>LSTM:</span>
                <div className="flex-1 mx-2 bg-gray-700/50 h-2 rounded overflow-hidden">
                  <div className="bg-purple-400 h-full" style={{width: "83%"}}></div>
                </div>
                <span className="font-bold text-purple-400 w-10">83%</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Model A:</span>
                <div className="flex-1 mx-2 bg-gray-700/50 h-2 rounded overflow-hidden">
                  <div className="bg-green-400 h-full" style={{width: "85%"}}></div>
                </div>
                <span className="font-bold text-green-400 w-10">85%</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Model B:</span>
                <div className="flex-1 mx-2 bg-gray-700/50 h-2 rounded overflow-hidden">
                  <div className="bg-orange-400 h-full" style={{width: "88%"}}></div>
                </div>
                <span className="font-bold text-orange-400 w-10">88%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-4xl font-bold text-center mb-12 text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text">
          How ESDD Works
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { step: "1️⃣", title: "Upload", desc: "Select your audio file" },
            { step: "2️⃣", title: "Process", desc: "Extract MFCC features" },
            { step: "3️⃣", title: "Analyze", desc: "4 models predict in parallel" },
            { step: "4️⃣", title: "Report", desc: "Get detailed results" }
          ].map((item, i) => (
            <div key={i} className="relative">
              <div className="bg-gradient-to-br from-black/40 to-slate-900/40 border border-cyan-500/20 rounded-xl p-6 text-center">
                <div className="text-4xl mb-3">{item.step}</div>
                <h4 className="font-bold text-lg text-cyan-300 mb-2">{item.title}</h4>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </div>
              {i < 3 && <div className="hidden md:block absolute -right-2 top-1/2 transform -translate-y-1/2 text-2xl text-cyan-500/50">→</div>}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-black/40 to-black/30 border border-cyan-500/50 rounded-3xl p-12 text-center">
          <h3 className="text-4xl font-bold mb-4 text-white">
            Ready to Detect Deepfakes?
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Upload an audio file now and experience the power of our advanced ensemble model for environmental deepfake detection.
          </p>
          <Link href="/upload">
            <button className="px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-xl font-bold text-lg transition transform hover:scale-105 active:scale-95 shadow-lg shadow-cyan-500/50">
              Start Detection Now →
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
