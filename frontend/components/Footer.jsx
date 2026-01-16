"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-black via-black to-black text-white overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-1/3 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10">
        {/* Top Gradient Line */}
        <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>

        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* About ESDD */}
            <div className="group">
              <h3 className="text-lg font-bold mb-4 text-cyan-300 flex items-center gap-2">
                <span className="text-2xl">🎵</span> ESDD Platform
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Environmental Sound Deepfake Detection platform using advanced AI models to identify and analyze audio manipulations with high accuracy.
              </p>
              <div className="flex gap-3">
                <span className="px-3 py-1 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 text-blue-300 text-xs font-semibold">
                  CNN
                </span>
                <span className="px-3 py-1 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-purple-300 text-xs font-semibold">
                  LSTM
                </span>
                <span className="px-3 py-1 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 text-green-300 text-xs font-semibold">
                  Hybrid
                </span>
              </div>
            </div>

            {/* Models & Features */}
            <div className="group">
              <h3 className="text-lg font-bold mb-4 text-blue-300 flex items-center gap-2">
                <span className="text-2xl">🧠</span> AI Models
              </h3>
              <ul className="space-y-2">
                <li className="text-gray-400 text-sm flex items-center gap-2">
                  <span className="text-blue-400">▸</span>
                  <span>Baseline CNN (78-82%)</span>
                </li>
                <li className="text-gray-400 text-sm flex items-center gap-2">
                  <span className="text-purple-400">▸</span>
                  <span>Baseline LSTM (80-85%)</span>
                </li>
                <li className="text-gray-400 text-sm flex items-center gap-2">
                  <span className="text-orange-400">▸</span>
                  <span>Proposed Model B (85-90%)</span>
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div className="group">
              <h3 className="text-lg font-bold mb-4 text-purple-300 flex items-center gap-2">
                <span className="text-2xl">🔗</span> Quick Links
              </h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="text-gray-400 hover:text-cyan-300 transition-all duration-300 text-sm flex items-center gap-2 group/link">
                    <span className="text-cyan-500 opacity-0 group-hover/link:opacity-100 transition-all duration-300">→</span>
                    <span>Home</span>
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-gray-400 hover:text-cyan-300 transition-all duration-300 text-sm flex items-center gap-2 group/link">
                    <span className="text-cyan-500 opacity-0 group-hover/link:opacity-100 transition-all duration-300">→</span>
                    <span>About & Team</span>
                  </Link>
                </li>
                <li>
                  <Link href="/upload" className="text-gray-400 hover:text-cyan-300 transition-all duration-300 text-sm flex items-center gap-2 group/link">
                    <span className="text-cyan-500 opacity-0 group-hover/link:opacity-100 transition-all duration-300">→</span>
                    <span>Analyze Audio</span>
                  </Link>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-cyan-300 transition-all duration-300 text-sm flex items-center gap-2 group/link">
                    <span className="text-cyan-500 opacity-0 group-hover/link:opacity-100 transition-all duration-300">→</span>
                    <span>Research Paper</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Features Highlight */}
          <div className="mb-12 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 border border-cyan-500/20 rounded-2xl p-6 backdrop-blur-xl overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/5 to-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10 grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl mb-2">📊</div>
                <h4 className="font-semibold text-cyan-300 text-sm mb-1">Real-time Analysis</h4>
                <p className="text-gray-400 text-xs">Fast audio processing with multiple AI models</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">📈</div>
                <h4 className="font-semibold text-blue-300 text-sm mb-1">Detailed Reports</h4>
                <p className="text-gray-400 text-xs">Spectrograms, MFCC, and XAI heatmaps</p>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🌿</div>
                <h4 className="font-semibold text-purple-300 text-sm mb-1">Environmental Focus</h4>
                <p className="text-gray-400 text-xs">Trained on 11,324+ environmental audio samples</p>
              </div>
            </div>
          </div>

          {/* Bottom Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>

          {/* Copyright */}
          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-500 text-center md:text-left">
              <p>© 2025 ESDD - Environmental Sound Deepfake Detection</p>
              <p className="text-xs mt-1">Advanced AI-powered audio forensics platform</p>
            </div>
            
            <div className="flex justify-center gap-4 text-xs">
              <a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors duration-300">Privacy</a>
              <span className="text-gray-700">•</span>
              <a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors duration-300">Terms</a>
              <span className="text-gray-700">•</span>
              <a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors duration-300">Contact</a>
            </div>
          </div>
        </div>
      </div>

      {/* Gradient Footer Line */}
      <div className="h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent"></div>
    </footer>
  );
}

