import { API_BASE_URL } from "./config";

// Upload file for analysis
export const uploadAudio = async (file, modelChoice) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("model", modelChoice);

  const res = await fetch(`${API_BASE_URL}/analyze/`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) throw new Error("Upload failed");
  return res.json();
};

// Fetch saved reports
export const fetchReports = async () => {
  const res = await fetch(`${API_BASE_URL}/reports/`);
  if (!res.ok) throw new Error("Failed to fetch reports");
  return res.json();
};

// Health check
export const checkHealth = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/health`);
    return res.ok;
  } catch {
    return false;
  }
};
