import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export interface PetOption {
  id: 'dog' | 'maia' | 'tora';
  name: string;
  sprite: string;
}

export const PET_OPTIONS: PetOption[] = [
  { id: 'dog', name: 'Leo', sprite: '/sprites/oneko/oneko-dog.gif' },
  { id: 'maia', name: 'Maia', sprite: '/sprites/oneko/oneko-maia.gif' },
  { id: 'tora', name: 'Tora', sprite: '/sprites/oneko/oneko-tora.gif' },
];

export type PetId = PetOption['id'];

interface PetContextValue {
  enabled: boolean;
  setEnabled: (val: boolean) => void;
  toggleEnabled: () => void;
  petId: PetId;
  setPetId: (id: PetId) => void;
  activePet: PetOption;
}

const PetContext = createContext<PetContextValue | undefined>(undefined);

const ENABLED_KEY = 'portfolio-pet-enabled';
const SKIN_KEY = 'portfolio-pet-skin';

export function PetProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabledState] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(ENABLED_KEY);
      return saved !== null ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  const [petId, setPetIdState] = useState<PetId>(() => {
    try {
      const saved = localStorage.getItem(SKIN_KEY) as PetId | null;
      if (saved && PET_OPTIONS.some((p) => p.id === saved)) return saved;
    } catch {
      // ignore
    }
    return 'dog';
  });

  useEffect(() => {
    try {
      localStorage.setItem(ENABLED_KEY, JSON.stringify(enabled));
    } catch {
      // ignore
    }
  }, [enabled]);

  useEffect(() => {
    try {
      localStorage.setItem(SKIN_KEY, petId);
    } catch {
      // ignore
    }
  }, [petId]);

  const setEnabled = (val: boolean) => setEnabledState(val);
  const toggleEnabled = () => setEnabledState((prev) => !prev);
  const setPetId = (id: PetId) => {
    setPetIdState(id);
    if (!enabled) setEnabledState(true);
  };

  const activePet = PET_OPTIONS.find((p) => p.id === petId) ?? PET_OPTIONS[0];

  return (
    <PetContext.Provider value={{ enabled, setEnabled, toggleEnabled, petId, setPetId, activePet }}>
      {children}
    </PetContext.Provider>
  );
}

export function usePet() {
  const ctx = useContext(PetContext);
  if (!ctx) throw new Error('usePet must be used inside PetProvider');
  return ctx;
}
