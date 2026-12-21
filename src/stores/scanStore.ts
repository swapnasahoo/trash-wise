import { create } from "zustand";
import { Scan } from "../types/Scan";

interface ScanState {
  scans: Scan[];
  addScan: (scan: Omit<Scan, "id" | "scannedAt">) => Scan;
  getScanById: (id: string) => Scan | undefined;
}

export const useScanStore = create<ScanState>((set, get) => ({
  scans: [],

  addScan: (scanData) => {
    const newScan: Scan = {
      ...scanData,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      scannedAt: new Date().toISOString(),
    };

    set((state) => ({
      scans: [newScan, ...state.scans],
    }));

    return newScan;
  },

  getScanById: (id) => get().scans.find((scan) => scan.id === id),
}));

export function formatRelativeTime(isoDate: string): string {
  const diffSeconds = Math.max(
    0,
    Math.floor((Date.now() - new Date(isoDate).getTime()) / 1000)
  );

  if (diffSeconds < 60) return "Just now";
  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
}
