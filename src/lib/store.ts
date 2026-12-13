"use client";

import { create } from "zustand";

type Store = {
  likes: Record<string, boolean>;
  saves: Record<string, boolean>;
  follows: Record<string, boolean>;
  authed: boolean;
  toast: string | null;
  toggleLike: (id: string) => void;
  toggleSave: (id: string) => void;
  toggleFollow: (id: string) => void;
  setAuthed: (v: boolean) => void;
  setToast: (v: string | null) => void;
};

export const useStore = create<Store>((set) => ({
  likes: {},
  saves: {},
  follows: { u1: true },
  authed: false,
  toast: null,
  toggleLike: (id) => set((s) => ({ likes: { ...s.likes, [id]: !s.likes[id] } })),
  toggleSave: (id) => set((s) => ({ saves: { ...s.saves, [id]: !s.saves[id] } })),
  toggleFollow: (id) => set((s) => ({ follows: { ...s.follows, [id]: !s.follows[id] } })),
  setAuthed: (v) => set({ authed: v }),
  setToast: (v) => set({ toast: v }),
}));
