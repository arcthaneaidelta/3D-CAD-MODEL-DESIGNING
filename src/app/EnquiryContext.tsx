import React, { createContext, useContext, useState } from 'react';

interface EnquiryContextValue {
  isOpen: boolean;
  selectedCabin: string;
  openEnquiry: (cabinName?: string) => void;
  closeEnquiry: () => void;
  favourites: string[];
  toggleFavourite: (cabinId: string) => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export const EnquiryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCabin, setSelectedCabin] = useState('');
  const [favourites, setFavourites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('ff_favourites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const openEnquiry = (cabinName = '') => {
    setSelectedCabin(cabinName);
    setIsOpen(true);
  };

  const closeEnquiry = () => {
    setIsOpen(false);
  };

  const toggleFavourite = (cabinId: string) => {
    setFavourites((prev) => {
      const next = prev.includes(cabinId)
        ? prev.filter((id) => id !== cabinId)
        : [...prev, cabinId];
      try {
        localStorage.setItem('ff_favourites', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  return (
    <EnquiryContext.Provider
      value={{ isOpen, selectedCabin, openEnquiry, closeEnquiry, favourites, toggleFavourite }}
    >
      {children}
    </EnquiryContext.Provider>
  );
};

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error('useEnquiry must be used within EnquiryProvider');
  return ctx;
}
