"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  ReactNode,
} from "react";
import { ServiceCardData } from "@/data/website-data";
import { ConsultationModal } from "@/components/ConsultationModal";
import { SolutionFinderDrawer } from "@/components/SolutionFinderDrawer";
import { ServiceModal } from "@/components/ServiceModal";
import { StoryModal } from "@/components/StoryModal";

interface ModalContextType {
  isConsultationOpen: boolean;
  openConsultation: (topic?: string) => void;
  closeConsultation: () => void;
  openSolutionFinder: () => void;
  closeSolutionFinder: () => void;
  openServiceDetail: (service: ServiceCardData) => void;
  closeServiceDetail: () => void;
  openStory: (index?: number) => void;
  closeStory: () => void;
  showToast: (message: string) => void;
  likedPosts: Set<string>;
  savedPosts: Set<string>;
  toggleLike: (id: string) => void;
  toggleSave: (id: string) => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [consultationTopic, setConsultationTopic] = useState("");
  const [isSolutionFinderOpen, setIsSolutionFinderOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceCardData | null>(null);
  const [storyIndex, setStoryIndex] = useState<number | null>(null);

  const [likedPosts, setLikedPosts] = useState<Set<string>>(
    () => new Set(["ai-automation", "software-dev"])
  );
  const [savedPosts, setSavedPosts] = useState<Set<string>>(
    () => new Set(["ai-automation", "enterprise-solutions"])
  );

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  }, []);

  const openConsultation = useCallback((topic?: string) => {
    setConsultationTopic(topic || "General AI Advisory");
    setIsConsultationOpen(true);
  }, []);

  const closeConsultation = useCallback(() => {
    setIsConsultationOpen(false);
  }, []);

  const openSolutionFinder = useCallback(() => {
    setIsSolutionFinderOpen(true);
  }, []);

  const closeSolutionFinder = useCallback(() => {
    setIsSolutionFinderOpen(false);
  }, []);

  const openServiceDetail = useCallback((service: ServiceCardData) => {
    setSelectedService(service);
  }, []);

  const closeServiceDetail = useCallback(() => {
    setSelectedService(null);
  }, []);

  const openStory = useCallback((index = 0) => {
    setStoryIndex(index);
  }, []);

  const closeStory = useCallback(() => {
    setStoryIndex(null);
  }, []);

  const toggleLike = useCallback((id: string) => {
    setLikedPosts((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const toggleSave = useCallback(
    (id: string) => {
      setSavedPosts((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
          showToast("Removed from Saved Blueprints");
        } else {
          next.add(id);
          showToast("Saved to Blueprints");
        }
        return next;
      });
    },
    [showToast]
  );

  return (
    <ModalContext.Provider
      value={{
        isConsultationOpen,
        openConsultation,
        closeConsultation,
        openSolutionFinder,
        closeSolutionFinder,
        openServiceDetail,
        closeServiceDetail,
        openStory,
        closeStory,
        showToast,
        likedPosts,
        savedPosts,
        toggleLike,
        toggleSave,
      }}
    >
      {children}

      <ConsultationModal
        isOpen={isConsultationOpen}
        prefilledTopic={consultationTopic}
        onClose={closeConsultation}
        onSubmitted={() => showToast("Request received! ZELIOK architects will reply within 24 hours.")}
      />

      <SolutionFinderDrawer
        isOpen={isSolutionFinderOpen}
        onClose={closeSolutionFinder}
        onSelectSolution={(sol) => {
          closeSolutionFinder();
          openConsultation(sol);
        }}
      />

      <ServiceModal
        card={selectedService}
        onClose={closeServiceDetail}
        onBookConsultation={(title) => {
          closeServiceDetail();
          openConsultation(title);
        }}
        isLiked={selectedService ? likedPosts.has(selectedService.id) : false}
        isSaved={selectedService ? savedPosts.has(selectedService.id) : false}
        onToggleLike={toggleLike}
        onToggleSave={toggleSave}
        onCopyLink={(href) => {
          const url = typeof window !== "undefined" ? `${window.location.origin}${href}` : href;
          if (typeof navigator !== "undefined" && navigator.clipboard) {
            navigator.clipboard.writeText(url).catch(() => {});
          }
          showToast("Service link copied to clipboard");
        }}
      />

      <StoryModal
        initialIndex={storyIndex}
        onClose={closeStory}
        onDeployOutcome={(topic) => {
          closeStory();
          openConsultation(topic);
        }}
      />

      {/* Global Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-18 md:bottom-6 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-slate-900 text-white text-xs font-medium shadow-2xl border border-white/15"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </ModalContext.Provider>
  );
}

export function useModals() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModals must be used within a ModalProvider");
  }
  return context;
}
