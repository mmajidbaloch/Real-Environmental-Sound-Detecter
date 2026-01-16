"use client";

import { useState } from "react";
import { uploadAudio } from "@/lib/apiClient";

export default function useAudioUpload() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleUpload = async (file, modelChoice) => {
    setLoading(true);
    setError(null);

    try {
      const data = await uploadAudio(file, modelChoice);
      setResult(data);
    } catch (err) {
      setError(err.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return { loading, result, error, handleUpload };
}
