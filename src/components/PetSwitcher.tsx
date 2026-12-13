import { useState, useEffect, useRef } from 'react';
import { PawPrint, Check, ChevronUp } from 'lucide-react';
import { PET_OPTIONS, usePet } from '@/contexts/PetContext';

export default function PetSwitcher() {
  const { enabled, toggleEnabled, petId, setPetId, activePet } = usePet();
  const [open, setOpen] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setFinePointer(window.matchMedia('(pointer: fine)').matches);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (!finePointer) return null;

  return (
    <div ref={menuRef} className="fixed bottom-5 left-5 z-50 font-instrumentsans">
      {open && (
        <div
          className="absolute bottom-full left-0 mb-2.5 w-56 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#141414] shadow-2xl p-2.5"
          role="menu"
        >
          {/* Toggle row */}
          <div className="flex items-center justify-between px-2 pb-2 mb-1.5 border-b border-zinc-200 dark:border-zinc-800">
            <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-200">
              Cursor Companion
            </span>
            <button
              type="button"
              onClick={toggleEnabled}
              className={`px-2.5 py-0.5 text-[11px] font-semibold rounded-md border transition-colors cursor-pointer ${
                enabled
                  ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-100'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 border-zinc-300 dark:border-zinc-700'
              }`}
            >
              {enabled ? 'On' : 'Off'}
            </button>
          </div>

          {/* Pet options */}
          <div className="space-y-1">
            {PET_OPTIONS.map((pet) => {
              const isSelected = petId === pet.id;
              return (
                <button
                  key={pet.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  onClick={() => {
                    setPetId(pet.id);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                    isSelected && enabled
                      ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white font-semibold'
                      : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/70'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="w-6 h-6 shrink-0 flex items-center justify-center overflow-hidden rounded bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700">
                      <span
                        className="w-8 h-8 shrink-0 inline-block"
                        style={{
                          backgroundImage: `url(${pet.sprite})`,
                          backgroundPosition: '-96px -96px',
                          imageRendering: 'pixelated',
                          transform: 'scale(0.72)',
                        }}
                      />
                    </span>
                    <span>{pet.name}</span>
                  </span>
                  {isSelected && enabled && (
                    <Check size={14} className="text-zinc-900 dark:text-zinc-100 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Floating bottom-left trigger pill */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Cursor companion settings"
        aria-expanded={open}
        title="Cursor companion"
        className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#141414] text-zinc-800 dark:text-zinc-200 hover:border-zinc-300 dark:hover:border-zinc-700 shadow-lg transition-all duration-200 cursor-pointer"
      >
        <span className="relative flex items-center justify-center w-6 h-6 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 overflow-hidden shrink-0">
          {enabled ? (
            <span
              className="w-8 h-8 shrink-0 inline-block"
              style={{
                backgroundImage: `url(${activePet.sprite})`,
                backgroundPosition: '-96px -96px',
                imageRendering: 'pixelated',
                transform: 'scale(0.68)',
              }}
            />
          ) : (
            <PawPrint size={13} className="text-zinc-500 dark:text-zinc-400" />
          )}
        </span>
        <span className="text-xs font-medium">
          {enabled ? activePet.name : 'Pet Off'}
        </span>
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            enabled ? 'bg-zinc-900 dark:bg-zinc-100' : 'bg-zinc-400 dark:bg-zinc-600'
          }`}
        />
        <ChevronUp
          size={13}
          className={`text-zinc-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
    </div>
  );
}
