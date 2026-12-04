"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { SavedStayPreview } from "@/types/resort";
import { getDefaultStayDates } from "@/lib/date";

interface SearchCriteria {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  rooms: number;
}

interface BookingState {
  search: SearchCriteria;
  selectedRoomSlug: string | null;
  selectedAddOnIds: string[];
  selectedOfferSlug: string | null;
  savedPreviews: SavedStayPreview[];
  setSearch: (partial: Partial<SearchCriteria>) => void;
  setSelectedRoomSlug: (slug: string | null) => void;
  toggleAddOn: (id: string) => void;
  setSelectedOfferSlug: (slug: string | null) => void;
  savePreview: (preview: SavedStayPreview) => void;
  removePreview: (reference: string) => void;
  updateItineraryNote: (reference: string, day: number, note: string) => void;
  resetDraft: () => void;
}

const defaults = getDefaultStayDates();

export const useBookingStore = create<BookingState>()(
  persist(
    (set) => ({
      search: {
        checkIn: defaults.checkIn,
        checkOut: defaults.checkOut,
        adults: 2,
        children: 0,
        rooms: 1,
      },
      selectedRoomSlug: null,
      selectedAddOnIds: [],
      selectedOfferSlug: null,
      savedPreviews: [],
      setSearch: (partial) =>
        set((state) => ({
          search: { ...state.search, ...partial },
        })),
      setSelectedRoomSlug: (slug) => set({ selectedRoomSlug: slug }),
      toggleAddOn: (id) =>
        set((state) => ({
          selectedAddOnIds: state.selectedAddOnIds.includes(id)
            ? state.selectedAddOnIds.filter((item) => item !== id)
            : [...state.selectedAddOnIds, id],
        })),
      setSelectedOfferSlug: (slug) => set({ selectedOfferSlug: slug }),
      savePreview: (preview) =>
        set((state) => ({
          savedPreviews: [
            preview,
            ...state.savedPreviews.filter((p) => p.reference !== preview.reference),
          ],
        })),
      removePreview: (reference) =>
        set((state) => ({
          savedPreviews: state.savedPreviews.filter((p) => p.reference !== reference),
        })),
      updateItineraryNote: (reference, day, note) =>
        set((state) => ({
          savedPreviews: state.savedPreviews.map((p) => {
            if (p.reference !== reference) return p;
            const filtered = p.itineraryNotes.filter((n) => n.day !== day);
            return {
              ...p,
              itineraryNotes: [...filtered, { day, note }].sort(
                (a, b) => a.day - b.day
              ),
            };
          }),
        })),
      resetDraft: () =>
        set({
          selectedRoomSlug: null,
          selectedAddOnIds: [],
          selectedOfferSlug: null,
        }),
    }),
    {
      name: "sereva-stay-storage",
      partialize: (state) => ({
        search: state.search,
        savedPreviews: state.savedPreviews,
      }),
    }
  )
);
