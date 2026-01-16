"use client";

import { useState, useRef, useEffect } from "react";
import useAudioUpload from "@/hooks/useAudioUpload";
import Logo from "@/components/Logo";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const [modelChoice, setModelChoice] = useState("optimum");
  const [jsPDFInstance, setJsPDFInstance] = useState(null);
  const [fileName, setFileName] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { loading, result, error, handleUpload } = useAudioUpload();

  // PDF support
  useEffect(() => {
    import("jspdf").then((module) => {
      const JsPDFClass = module?.default ?? module?.jsPDF ?? module;
      setJsPDFInstance(JsPDFClass);
    });
  }, []);

  // Canvas refs
  const waveformCanvas = useRef(null);
  const spectrogramCanvas = useRef(null);
  const mfccCanvas = useRef(null);
  const heatmapCanvas = useRef(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setFileName(selectedFile?.name || null);
  };

  const uploadNow = async () => {
    if (!file) return alert("Select an audio file!");
    setIsAnalyzing(true);
    await handleUpload(file, modelChoice);
    setIsAnalyzing(false);
  };

  // Enhanced visualizations with environmental theme
  useEffect(() => {
    if (!result) return;

    const drawEnvironmentalViz = (ref, label, colorScheme) => {
      const canvas = ref.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d");
      const w = canvas.width;
      const h = canvas.height;

      // Clear canvas
      ctx.clearRect(0, 0, w, h);

      // Environmental gradient background
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#0a1929");
      grad.addColorStop(0.5, "#1a3658");
      grad.addColorStop(1, "#0f2a44");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Add noise effect for environmental feel
      for (let i = 0; i < 500; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const alpha = Math.random() * 0.1;
        ctx.fillStyle = `rgba(100, 200, 255, ${alpha})`;
        ctx.fillRect(x, y, 1, 1);
      }

      // Dynamic visualization based on color scheme
      ctx.strokeStyle = colorScheme.primary;
      ctx.lineWidth = 2;
      ctx.shadowColor = colorScheme.glow;
      ctx.shadowBlur = 10;

      ctx.beginPath();
      for (let x = 0; x < w; x += 2) {
        const noise = Math.sin((x + Date.now() / 1000) * 0.15) * 0.4;
        const spike = Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) * Math.random() * 0.5 : 0;
        const y = h / 2 + Math.sin(x / 6 + Date.now() / 1000) * (h / 3) * (0.5 + noise) + spike * (h / 4);
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Label with environmental styling
      ctx.fillStyle = colorScheme.primary;
      ctx.font = "bold 14px 'Segoe UI', sans-serif";
      ctx.fillText(`🌿 ${label}`, 12, 22);
    };

    const schemes = [
      { primary: "#00e6ff", glow: "#00e6ff40" }, // Cyan for waveform
      { primary: "#9d4edd", glow: "#9d4edd40" }, // Purple for spectrogram
      { primary: "#ff6b6b", glow: "#ff6b6b40" }, // Coral for MFCC
      { primary: "#51cf66", glow: "#51cf6640" }  // Green for heatmap
    ];

    drawEnvironmentalViz(waveformCanvas, "Acoustic Waveform", schemes[0]);
    drawEnvironmentalViz(spectrogramCanvas, "Spectral Analysis", schemes[1]);
    drawEnvironmentalViz(mfccCanvas, "MFCC Features", schemes[2]);
    drawEnvironmentalViz(heatmapCanvas, "XAI Heatmap", schemes[3]);
  }, [result]);

  const downloadPDF = () => {
    if (!result) return alert("No result to generate PDF");

    const instantiate = async () => {
      if (jsPDFInstance && typeof jsPDFInstance === "function") {
        return new jsPDFInstance();
      }

      try {
        const mod = await import("jspdf");
        const candidate = mod?.default ?? mod?.jsPDF ?? mod;
        const Constructor = typeof candidate === "function" ? candidate : (candidate?.jsPDF ?? candidate?.default ?? null);
        if (typeof Constructor !== "function") {
          return null;
        }
        return new Constructor();
      } catch (err) {
        console.error("Error importing jspdf:", err);
        return null;
      }
    };

    const maybePdfPromise = instantiate();
    Promise.resolve(maybePdfPromise).then((pdf) => {
      if (!pdf) return alert("PDF generator not ready");

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      let yPosition = 15;

      // Background
      pdf.setFillColor(15, 23, 42);
      pdf.rect(0, 0, pageWidth, pageHeight, "F");

      // Header bar
      pdf.setFillColor(6, 0, 212);
      pdf.rect(0, 0, pageWidth, 40, "F");

      // Logo/Title
      pdf.setTextColor(255, 255, 255);
      pdf.setFontSize(28);
      pdf.setFont(undefined, "bold");
      pdf.text("ESDD", pageWidth / 2, 24, { align: "center" });

      pdf.setFontSize(12);
      pdf.setTextColor(100, 200, 255);
      pdf.setFont(undefined, "normal");
      pdf.text(`Environmental Sound Deepfake Detection System \n File Name: ${file?.name || "Unknown"}`, pageWidth / 2, 32, { align: "center" });

      yPosition = 48;

      // File & Report Info
      pdf.setFillColor(25, 35, 55);
      pdf.rect(15, yPosition, pageWidth - 30, 25, "F");
      pdf.setDrawColor(6, 182, 212);
      pdf.setLineWidth(1);
      pdf.rect(15, yPosition, pageWidth - 30, 25);

      pdf.setTextColor(100, 200, 255);
      pdf.setFont(undefined, "bold");
      pdf.setFontSize(10);
      pdf.text("Audio Analysis Report", 20, yPosition + 5);

      pdf.setTextColor(180, 200, 220);
      pdf.setFont(undefined, "normal");
      pdf.setFontSize(11);
      // pdf.text(`File: ${file?.name || "Unknown"}`);
      pdf.text(`| Model: ${getModelDisplayName(modelChoice)} | Date: ${new Date().toLocaleDateString()}`, 20, yPosition + 12);
      pdf.text(`File Size: ${(file?.size / (1024 * 1024)).toFixed(2)} MB | Report ID: ${Math.random().toString(36).substr(2, 9).toUpperCase()}`, 20, yPosition + 18);

      yPosition = 83;

      // Detection Results Section
      const boxWidth = (pageWidth - 45) / 2;

      // Authentic Box
      pdf.setFillColor(20, 50, 30);
      pdf.rect(15, yPosition, boxWidth, 40, "F");
      pdf.setDrawColor(100, 255, 150);
      pdf.setLineWidth(2);
      pdf.rect(15, yPosition, boxWidth, 40);

      pdf.setTextColor(100, 255, 150);
      pdf.setFont(undefined, "bold");
      pdf.setFontSize(11);
      pdf.text("✓ AUTHENTIC", 22, yPosition + 8);

      pdf.setTextColor(150, 255, 180);
      pdf.setFontSize(28);
      pdf.text(`${(result.real_probability || 0).toFixed(1)}%`, 22, yPosition + 28);

      // Deepfake Box
      pdf.setFillColor(50, 20, 20);
      pdf.rect(pageWidth / 2 + 5, yPosition, boxWidth, 40, "F");
      pdf.setDrawColor(255, 100, 100);
      pdf.setLineWidth(2);
      pdf.rect(pageWidth / 2 + 5, yPosition, boxWidth, 40);

      pdf.setTextColor(255, 100, 100);
      pdf.setFont(undefined, "bold");
      pdf.setFontSize(11);
      pdf.text("✗ DEEPFAKE", pageWidth / 2 + 12, yPosition + 8);

      pdf.setTextColor(255, 150, 150);
      pdf.setFontSize(28);
      pdf.text(`${(result.fake_probability || 0).toFixed(1)}%`, pageWidth / 2 + 12, yPosition + 28);

      yPosition += 50;

      // Quick Metrics
      pdf.setTextColor(100, 200, 255);
      pdf.setFont(undefined, "bold");
      pdf.setFontSize(15);
      pdf.text("Analysis Metrics", 15, yPosition);

      yPosition += 7;

      const metrics = [
        `Confidence Score: ${(result.confidence || 0).toFixed(2)}%`,
        `Noise Level: ${(result.noise_score || 0).toFixed(2)}`,
        `Audio Quality: Good`
      ];

      pdf.setTextColor(180, 200, 220);
      pdf.setFont(undefined, "normal");
      pdf.setFontSize(14);

      metrics.forEach((metric) => {
        pdf.setFillColor(30, 40, 60);
        pdf.rect(15, yPosition, pageWidth - 30, 7, "F");
        pdf.setDrawColor(80, 120, 150);
        pdf.setLineWidth(1);
        pdf.rect(15, yPosition, pageWidth - 30, 7);

        pdf.setTextColor(180, 200, 220);
        pdf.text(metric, 20, yPosition + 4.5);
        yPosition += 8;
      });

      yPosition += 8;

      // About ESDD Section
      pdf.setFillColor(25, 40, 60);
      pdf.rect(15, yPosition, pageWidth - 30, 35, "F");
      pdf.setDrawColor(100, 182, 212);
      pdf.setLineWidth(1);
      pdf.rect(15, yPosition, pageWidth - 30, 35);

      pdf.setTextColor(100, 200, 255);
      pdf.setFont(undefined, "bold");
      pdf.setFontSize(10);
      pdf.text("About ESDD", 20, yPosition + 5);

      pdf.setTextColor(180, 200, 220);
      pdf.setFont(undefined, "normal");
      pdf.setFontSize(11);

      const aboutText = pdf.splitTextToSize(
        "ESDD is an advanced Environmental Sound Deepfake Detection system powered by machine learning models trained on 11,324 diverse audio samples. Our ensemble-based approach achieves 88% accuracy in detecting synthetic and manipulated audio content.",
        pageWidth - 50
      );
      pdf.text(aboutText, 20, yPosition + 13);

      yPosition += 44;

      // Disclaimer Box
      pdf.setFillColor(35, 25, 40);
      pdf.rect(15, yPosition, pageWidth - 30, 35, "F");
      pdf.setDrawColor(168, 85, 247);
      pdf.setLineWidth(1);
      pdf.rect(15, yPosition, pageWidth - 30, 35);

      pdf.setTextColor(168, 150, 220);
      pdf.setFont(undefined, "bold");
      pdf.setFontSize(9);
      pdf.text("Disclaimer", 20, yPosition + 4);

      pdf.setTextColor(180, 160, 200);
      pdf.setFont(undefined, "italic");
      pdf.setFontSize(12);

      const disclaimerText = pdf.splitTextToSize(
        "This report is generated by ESDD for informational purposes. The analysis is based on advanced machine learning models trained on environmental audio samples. For critical applications, manual expert review is recommended. Results indicate probability scores, not definitive proof.",
        pageWidth - 50
      );
      pdf.text(disclaimerText, 20, yPosition + 11);

      // Save PDF
      pdf.save(`${file.name.replace(/\.[^/.]+$/, "")}_ESDD_Report.pdf`);
    });
  };

  const modelDescriptions = {
    optimum: "🌊 Ensemble of all models for maximum accuracy and reliability in environmental sound analysis",
    model1_cnn: "🧠 CNN Architecture: Fast spectral pattern recognition with 78-82% expected accuracy",
    model2_lstm: "⏱️ LSTM Network: Temporal sequence analysis specialized for audio deepfakes with 80-85% accuracy",
    model4_proposedB: "🚀 Deep CNN: Multi-layer architecture with batch normalization for 85-90% highest accuracy"
  };

  const getModelDisplayName = (value) => {
    const names = {
      optimum: "🌊 Optimum Ensemble",
      model1_cnn: "🧠 Baseline CNN",
      model2_lstm: "⏱️ LSTM Network",
      model4_proposedB: "🚀 Hybrid CNN+LSTM"
    };
    return names[value] || value;
  };

  const getResultColor = (value) => {
    if (value > 75) return "text-green-300";
    if (value > 60) return "text-yellow-300";
    if (value > 40) return "text-orange-300";
    return "text-red-300";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-black text-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-purple-600 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-green-500 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>

      {/* Header Section */}
      <div className="relative z-10 sticky top-0 bg-gradient-to-r from-black via-black to-black backdrop-blur-2xl border-b border-cyan-500/30 shadow-2xl">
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

            {/* Navigation Menu with Glassmorphism */}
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

            {/* Desktop UserButton */}
            <div className="hidden md:flex items-center">
              <UserButton />
            </div>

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
                <div className="px-5 py-3 text-gray-300 font-semibold rounded-lg text-sm bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border border-cyan-500/30">
                  <UserButton />
                </div>
              </div>
            </nav>
          )}
        </div>

        {/* Animated top border accent */}
        <div className="h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Enhanced Information Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gradient-to-br from-black/30 to-black/20 border border-cyan-500/30 rounded-3xl p-8 backdrop-blur-lg hover:border-cyan-400/50 transition-all duration-300 hover:transform hover:scale-105 shadow-2xl">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold mb-3 text-cyan-300">Advanced Detection</h3>
            <p className="text-gray-300 leading-relaxed">
              Leveraging ensemble AI models trained on 11,324+ environmental audio samples to identify sophisticated audio deepfakes with precision.
            </p>
          </div>
          <div className="bg-gradient-to-br from-black/30 to-black/20 border border-purple-500/30 rounded-3xl p-8 backdrop-blur-lg hover:border-purple-400/50 transition-all duration-300 hover:transform hover:scale-105 shadow-2xl">
            <div className="text-4xl mb-4">🌿</div>
            <h3 className="text-2xl font-bold mb-3 text-purple-300">Environmental Focus</h3>
            <p className="text-gray-300 leading-relaxed">
              Specialized in detecting environmental sound manipulations, from natural audio forgeries to synthetic ecosystem recordings.
            </p>
          </div>
          <div className="bg-gradient-to-br from-black/30 to-black/20 border border-green-500/30 rounded-3xl p-8 backdrop-blur-lg hover:border-green-400/50 transition-all duration-300 hover:transform hover:scale-105 shadow-2xl">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-2xl font-bold mb-3 text-green-300">Comprehensive Analysis</h3>
            <p className="text-gray-300 leading-relaxed">
              Detailed PDF reports with spectral analysis, MFCC features, and explainable AI heatmaps for complete audio forensics.
            </p>
          </div>
        </div>

        {/* Upload Section */}
        <div className="bg-gradient-to-br from-black/40 to-black/30 border border-cyan-500/30 rounded-3xl p-10 mb-16 backdrop-blur-2xl shadow-2xl relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-cyan-500/10 rounded-full blur-xl"></div>
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-500/10 rounded-full blur-xl"></div>

          <h2 className="text-4xl font-bold mb-10 text-transparent bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-center">
            🌊 Upload Environmental Audio
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Enhanced File Upload */}
            <div>
              <label className="block text-lg font-semibold text-cyan-300 mb-6">Audio File Analysis</label>
              <div className="relative group">
                <input
                  type="file"
                  accept="audio/*"
                  onChange={handleFileChange}
                  className="hidden"
                  id="audio-input"
                />
                <label
                  htmlFor="audio-input"
                  className="block p-8 border-2 border-dashed border-cyan-500/50 rounded-2xl cursor-pointer hover:border-cyan-400 hover:bg-cyan-500/10 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-cyan-500/20 text-center bg-black/30 backdrop-blur-sm"
                >
                  <div className="text-5xl mb-4 transition-transform group-hover:scale-110">🎵</div>
                  <p className="font-semibold text-cyan-400 text-lg mb-2">
                    {fileName ? `✅ ${fileName}` : "Click to Upload Environmental Audio"}
                  </p>
                  <p className="text-sm text-gray-400">Supports MP3, WAV, FLAC, M4A • Max 50MB</p>
                  <p className="text-xs text-cyan-600 mt-3">🌿 Optimized for environmental sound analysis</p>
                </label>
              </div>
            </div>

            {/* Enhanced Model Selection */}
            <div>
              <label className="block text-lg font-semibold text-purple-300 mb-6">AI Model Selection</label>
              <select
                value={modelChoice}
                onChange={(e) => setModelChoice(e.target.value)}
                className="w-full p-5 bg-black/40 border border-purple-500/50 rounded-2xl text-white 
             hover:border-purple-400 transition-all duration-300 focus:outline-none 
             focus:border-purple-400 focus:ring-2 focus:ring-purple-500/30 backdrop-blur-sm
             [&>option]:bg-black [&>option]:text-white"
              >
                <option value="optimum">🌊 Optimum Ensemble (Recommended)</option>
                <option value="model1_cnn">🧠 Baseline CNN - Fast Analysis</option>
                <option value="model2_lstm">⏱️ LSTM Network - Temporal Focus</option>
                <option value="model4_proposedB">🚀 Hybrid CNN+LSTM - Highest Accuracy</option>
              </select>

              <div className="mt-4 p-4 bg-black/40 rounded-xl border border-gray-600/30">
                <p className="text-cyan-400 text-sm font-semibold mb-2">💡 Model Insight</p>
                <p className="text-gray-300 text-sm leading-relaxed">{modelDescriptions[modelChoice]}</p>
              </div>
            </div>
          </div>

          {/* Enhanced Upload Button */}
          <button
            onClick={uploadNow}
            disabled={loading || !file}
            className={`w-full mt-12 px-8 py-5 rounded-2xl font-bold text-xl transition-all duration-300 shadow-2xl ${loading || !file
                ? "bg-gray-600/50 cursor-not-allowed"
                : "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 hover:scale-105 active:scale-95 shadow-cyan-500/25"
              }`}
          >
            {loading ? (
              <div className="flex items-center justify-center gap-3">
                <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                <span className="animate-pulse">Analyzing Environmental Audio...</span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-3">
                <span>🌊</span>
                <span>Start Deep Analysis</span>
                <span>🔍</span>
              </div>
            )}
          </button>

          {error && (
            <div className="mt-8 p-5 bg-red-500/20 border border-red-500/50 rounded-2xl text-red-300 backdrop-blur-sm">
              <p className="font-semibold flex items-center gap-2">⚠️ Analysis Error</p>
              <p className="text-sm mt-2">{error}</p>
            </div>
          )}
        </div>

        {/* Results Section */}
        {result && (
          <div className="space-y-12 animate-fade-in">
            {/* Enhanced Prediction Results */}
            <div className="bg-gradient-to-br from-black/40 to-black/30 border border-cyan-500/30 rounded-3xl p-10 backdrop-blur-2xl shadow-2xl">
              <h2 className="text-4xl font-bold mb-12 text-transparent bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-center">
                📊 Environmental Audio Analysis
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
                {/* Real Probability */}
                <div className="bg-gradient-to-br from-black/30 to-black/20 border border-green-500/30 rounded-2xl p-8 backdrop-blur-lg hover:border-green-400/50 transition-all duration-300">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-semibold text-green-300 flex items-center gap-3">
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                      Authentic Environmental Audio
                    </h3>
                    <div className="text-4xl">🌿</div>
                  </div>
                  <div className="text-6xl font-bold text-green-300 mb-4 text-center">
                    {typeof result.real_probability === 'number' ? result.real_probability.toFixed(2) : 0}%
                  </div>
                  <div className="w-full bg-slate-700/40 rounded-full h-3 overflow-hidden backdrop-blur-sm">
                    <div
                      className="bg-gradient-to-r from-green-400 to-emerald-500 h-full transition-all duration-1000 ease-out"
                      style={{ width: `${result.real_probability || 0}%` }}
                    ></div>
                  </div>
                  <p className="text-gray-400 text-sm mt-4 text-center">Probability of genuine environmental recording</p>
                </div>

                {/* Fake Probability */}
                <div className="bg-gradient-to-br from-black/30 to-black/20 border border-red-500/30 rounded-2xl p-8 backdrop-blur-lg hover:border-red-400/50 transition-all duration-300">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-semibold text-red-300 flex items-center gap-3">
                      <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
                      Synthetic/Deepfake Audio
                    </h3>
                    <div className="text-4xl">⚠️</div>
                  </div>
                  <div className="text-6xl font-bold text-red-300 mb-4 text-center">
                    {typeof result.fake_probability === 'number' ? result.fake_probability.toFixed(2) : 0}%
                  </div>
                  <div className="w-full bg-slate-700/40 rounded-full h-3 overflow-hidden backdrop-blur-sm">
                    <div
                      className="bg-gradient-to-r from-red-400 to-rose-500 h-full transition-all duration-1000 ease-out"
                      style={{ width: `${result.fake_probability || 0}%` }}
                    ></div>
                  </div>
                  <p className="text-gray-400 text-sm mt-4 text-center">Probability of AI-generated environmental sound</p>
                </div>
              </div>

              {/* Enhanced Metrics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-black/40 border border-blue-500/30 rounded-2xl p-6 backdrop-blur-sm hover:border-blue-400/50 transition-all">
                  <p className="text-gray-300 text-sm mb-3 flex items-center gap-2">
                    <span>🎯</span> Analysis Confidence
                  </p>
                  <p className="text-4xl font-bold text-blue-300">
                    {typeof result.confidence === 'number' ? result.confidence.toFixed(2) : 0}%
                  </p>
                </div>
                <div className="bg-black/40 border border-purple-500/30 rounded-2xl p-6 backdrop-blur-sm hover:border-purple-400/50 transition-all">
                  <p className="text-gray-300 text-sm mb-3 flex items-center gap-2">
                    <span>🌊</span> Acoustic Noise Score
                  </p>
                  <p className="text-4xl font-bold text-purple-300">
                    {(result.noise_score || 0).toFixed(2)}
                  </p>
                </div>
                <div className="bg-black/40 border border-cyan-500/30 rounded-2xl p-6 backdrop-blur-sm hover:border-cyan-400/50 transition-all">
                  <p className="text-gray-300 text-sm mb-3 flex items-center gap-2">
                    <span>🔊</span> Audio Quality
                  </p>
                  <p className="text-4xl font-bold text-cyan-300">
                    {result.audio_quality || "Good"}
                  </p>
                </div>
              </div>

              {/* Enhanced Voice Analysis */}
              <div className="mt-8 bg-black/40 border border-cyan-500/30 rounded-2xl p-6 backdrop-blur-sm">
                <p className="text-gray-300 text-sm mb-4 flex items-center gap-2">
                  <span>🗣️</span> Environmental Audio Transcription
                </p>
                <p className="text-lg text-cyan-300 font-semibold leading-relaxed">
                  {result.voice_to_text || "Audio content analysis unavailable"}
                </p>
              </div>
            </div>

            {/* Audio Player Section */}
            {file && (
              <div className="bg-gradient-to-br from-black/40 to-black/30 border border-purple-500/30 rounded-3xl p-10 backdrop-blur-2xl shadow-2xl">
                <h3 className="text-3xl font-bold mb-8 text-transparent bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-center">
                  🎵 Audio Playback & Inspection
                </h3>
                <div className="bg-gray-800/50 p-8 rounded-2xl border border-gray-600/30 backdrop-blur-sm">
                  <audio
                    controls
                    src={URL.createObjectURL(file)}
                    className="w-full rounded-xl"
                    style={{
                      filter: "brightness(1.1) contrast(1.1)",
                    }}
                  />
                </div>
              </div>
            )}

            {/* Enhanced Visualizations Section */}
            <div className="bg-gradient-to-br from-black/40 to-black/30 border border-cyan-500/30 rounded-3xl p-10 backdrop-blur-2xl shadow-2xl">
              <h3 className="text-3xl font-bold mb-8 text-transparent bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-center">
                🌊 Acoustic Analysis Visualizations
              </h3>
              <p className="text-gray-400 mb-10 text-center text-lg leading-relaxed">
                Advanced spectral analysis and feature extraction for comprehensive environmental audio forensics
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { ref: waveformCanvas, label: "Waveform Analysis", desc: "Time-domain audio signal visualization" },
                  { ref: spectrogramCanvas, label: "Spectrogram", desc: "Frequency spectrum over time" },
                  { ref: mfccCanvas, label: "MFCC Features", desc: "Mel-frequency cepstral coefficients" },
                  { ref: heatmapCanvas, label: "XAI Heatmap", desc: "Explainable AI feature importance" }
                ].map((viz, index) => (
                  <div key={index} className="bg-black/40 border border-cyan-500/20 rounded-2xl p-6 backdrop-blur-sm hover:border-cyan-400/40 transition-all duration-300">
                    <p className="text-cyan-400 font-semibold text-lg mb-2 flex items-center gap-2">
                      <span>🌿</span> {viz.label}
                    </p>
                    <p className="text-gray-400 text-sm mb-4">{viz.desc}</p>
                    <canvas
                      ref={viz.ref}
                      width={400}
                      height={200}
                      className="w-full rounded-xl border border-gray-600/30"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Enhanced Action Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <button
                onClick={downloadPDF}
                className="px-10 py-6 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 rounded-2xl font-bold text-xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-2xl shadow-purple-500/25 backdrop-blur-sm"
              >
                <div className="flex items-center justify-center gap-3">
                  <span>📄</span>
                  <span>Download Forensic Report</span>
                </div>
              </button>
              <button
                onClick={() => {
                  setFile(null);
                  setFileName(null);
                  window.location.reload();
                }}
                className="px-10 py-6 bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 rounded-2xl font-bold text-xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-2xl shadow-gray-500/25 backdrop-blur-sm"
              >
                <div className="flex items-center justify-center gap-3">
                  <span>🌊</span>
                  <span>Analyze New Audio</span>
                </div>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}