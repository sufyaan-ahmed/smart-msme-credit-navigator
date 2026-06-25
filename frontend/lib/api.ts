import { Report } from './types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function uploadFile(file: File): Promise<{ id: string }> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_BASE}/upload`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Upload failed');
  }

  return response.json();
}

export async function analyzeData(id: string): Promise<void> {
  const response = await fetch(`${API_BASE}/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id }),
  });

  if (!response.ok) {
    throw new Error('Analysis failed');
  }
}

export async function getReport(id: string): Promise<Report> {
  const response = await fetch(`${API_BASE}/report/${id}`);

  if (!response.ok) {
    throw new Error('Failed to fetch report');
  }

  return response.json();
}
