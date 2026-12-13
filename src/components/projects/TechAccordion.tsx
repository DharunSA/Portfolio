import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { getTechIcon, hasTechIcon } from '@/data/techIcons';
import { IOS_EASE } from '@/components/ui/MotionPrimitives';

interface TechAccordionProps {
  tags: string[];
  projectId: string;
}

export default function TechAccordion({ tags, projectId }: TechAccordionProps) {
  const [hoveredTag, setHoveredTag] = useState<string | null>(null);
  const validTags = tags.filter((tag) => hasTechIcon(tag)).slice(0, 6);

  if (validTags.length === 0) return null;

  return (
    <div className="relative flex items-center" onClick={(e) => e.stopPropagation()}>
      <div className="group/tech flex items-center shrink-0">
        {validTags.map((tag, index) => {
          const iconUrl = getTechIcon(tag);
          if (!iconUrl) return null;

          return (
            <div
              key={`${projectId}-${tag}`}
              onMouseEnter={() => setHoveredTag(tag)}
              onMouseLeave={() => setHoveredTag(null)}
              className="relative w-6 h-6 rounded-full border border-border-primary bg-bg-card/80 backdrop-blur-[2px]
                         transition-all duration-300 ease-out
                         hover:scale-125 hover:z-30 hover:-translate-y-1 hover:border-border-secondary
                         cursor-help shrink-0 -ml-2 first:ml-0
                         group-hover/tech:ml-1 group-hover/tech:first:ml-0"
              style={{
                zIndex: 10 + index,
                transitionDelay: `${index * 15}ms`,
              }}
            >
              <img
                src={iconUrl}
                alt={tag}
                className="w-full h-full object-cover rounded-full pointer-events-none"
              />
              <AnimatePresence>
                {hoveredTag === tag && (
                  <motion.div
                    initial={{ opacity: 0, y: 4, scale: 0.9, x: '-50%' }}
                    animate={{ opacity: 1, y: 0, scale: 1, x: '-50%' }}
                    exit={{ opacity: 0, y: 3, scale: 0.92, x: '-50%' }}
                    transition={{ duration: 0.16, ease: IOS_EASE }}
                    className="absolute bottom-full left-1/2 mb-2 px-2.5 py-1
                               bg-black/90 border border-white/15 text-white text-[10px] font-medium
                               rounded-md shadow-xl whitespace-nowrap z-50 pointer-events-none"
                  >
                    {tag}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-black/90" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
