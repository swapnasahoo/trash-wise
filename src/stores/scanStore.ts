import { SAMPLE_SCANS } from "@/data/sampleScans";
import { createScanInDb, fetchUserScans } from "@/services/scanRepository";
import { create } from "zustand";
import { Scan } from "../types/Scan";

interface ScanState {
  scans: Scan[];
  isLoadingScans: boolean;
  loadScans: (userId: string) => Promise<void>;
  saveScan: (
    scan: Omit<Scan, "id" | "scannedAt">,
    userId?: string | null
  ) => Promise<Scan>;
  getScanById: (id: string) => Scan | undefined;
  clearScans: () => void;
}

export const useScanStore = create<ScanState>((set, get) => ({
  scans: [],
  isLoadingScans: false,

  loadScans: async (userId) => {
    try {
      set({ isLoadingScans: true });
      const scans = await fetchUserScans(userId);
      set({ scans, isLoadingScans: false });
    } catch (error) {
      console.error("Failed to load scans from Supabase:", error);
      set({ isLoadingScans: false });
    }
  },

  saveScan: async (scanData, userId) => {
    if (userId) {
      try {
        const persisted = await createScanInDb(userId, scanData);
        set((state) => ({
          scans: [persisted, ...state.scans],
        }));
        return persisted;
      } catch (error) {
        console.error("Failed to save scan to Supabase:", error);
      }
    }

    const localScan: Scan = {
      ...scanData,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      scannedAt: new Date().toISOString(),
    };

    set((state) => ({
      scans: [localScan, ...state.scans],
    }));

    return localScan;
  },

  getScanById: (id) =>
    get().scans.find((scan) => scan.id === id) ??
    SAMPLE_SCANS.find((scan) => scan.id === id),

  clearScans: () => set({ scans: [] }),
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
