import { useEffect, useRef, useState } from 'react';
import { usePet } from '@/contexts/PetContext';

type SpriteCoords = [number, number];

const SPRITE_SETS: Record<string, SpriteCoords[]> = {
  idle: [[-3, -3]],
  alert: [[-7, -3]],
  scratchSelf: [
    [-5, 0],
    [-6, 0],
    [-7, 0],
  ],
  scratchWallN: [
    [0, 0],
    [0, -1],
  ],
  scratchWallS: [
    [-7, -1],
    [-6, -2],
  ],
  scratchWallE: [
    [-2, -2],
    [-2, -3],
  ],
  scratchWallW: [
    [-4, 0],
    [-4, -1],
  ],
  tired: [[-3, -2]],
  sleeping: [
    [-2, 0],
    [-2, -1],
  ],
  N: [
    [-1, -2],
    [-1, -3],
  ],
  NE: [
    [0, -2],
    [0, -3],
  ],
  E: [
    [-3, 0],
    [-3, -1],
  ],
  SE: [
    [-5, -1],
    [-5, -2],
  ],
  S: [
    [-6, -3],
    [-7, -2],
  ],
  SW: [
    [-5, -3],
    [-6, -1],
  ],
  W: [
    [-4, -2],
    [-4, -3],
  ],
  NW: [
    [-1, 0],
    [-1, -1],
  ],
};

const PET_SPEED = 10;

export default function MousePet() {
  const { enabled, activePet } = usePet();
  const [canShow, setCanShow] = useState(false);
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCanShow(finePointer && !reducedMotion);
  }, []);

  useEffect(() => {
    if (!canShow || !enabled) return;
    const el = elRef.current;
    if (!el) return;

    let posX = 32;
    let posY = 32;
    let mouseX = 0;
    let mouseY = 0;
    let frameCount = 0;
    let idleTime = 0;
    let idleAnim: string | null = null;
    let idleAnimFrame = 0;
    let lastTimestamp = 0;
    let rafId = 0;

    try {
      const saved = window.localStorage.getItem('oneko-pos');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.posX === 'number' && typeof parsed.posY === 'number') {
          posX = Math.min(Math.max(16, parsed.posX), window.innerWidth - 16);
          posY = Math.min(Math.max(16, parsed.posY), window.innerHeight - 16);
        }
      }
    } catch {
      // ignore
    }

    el.style.left = `${posX - 16}px`;
    el.style.top = `${posY - 16}px`;

    const setSprite = (name: string, frame: number) => {
      const set = SPRITE_SETS[name] ?? SPRITE_SETS.idle;
      const sprite = set[frame % set.length];
      el.style.backgroundPosition = `${sprite[0] * 32}px ${sprite[1] * 32}px`;
    };

    setSprite('idle', 0);

    const resetIdleAnim = () => {
      idleAnim = null;
      idleAnimFrame = 0;
    };

    const runIdle = () => {
      idleTime += 1;

      if (idleTime > 10 && Math.floor(Math.random() * 200) === 0 && idleAnim === null) {
        const options = ['sleeping', 'scratchSelf'];
        if (posX < 32) options.push('scratchWallW');
        if (posY < 32) options.push('scratchWallN');
        if (posX > window.innerWidth - 32) options.push('scratchWallE');
        if (posY > window.innerHeight - 32) options.push('scratchWallS');
        idleAnim = options[Math.floor(Math.random() * options.length)];
      }

      switch (idleAnim) {
        case 'sleeping':
          if (idleAnimFrame < 8) {
            setSprite('tired', 0);
            break;
          }
          setSprite('sleeping', Math.floor(idleAnimFrame / 4));
          if (idleAnimFrame > 192) resetIdleAnim();
          break;
        case 'scratchWallN':
        case 'scratchWallS':
        case 'scratchWallE':
        case 'scratchWallW':
        case 'scratchSelf':
          setSprite(idleAnim, idleAnimFrame);
          if (idleAnimFrame > 9) resetIdleAnim();
          break;
        default:
          setSprite('idle', 0);
          return;
      }
      idleAnimFrame += 1;
    };

    const step = () => {
      frameCount += 1;
      const diffX = posX - mouseX;
      const diffY = posY - mouseY;
      const distance = Math.sqrt(diffX ** 2 + diffY ** 2);

      if (distance < PET_SPEED || distance < 48) {
        runIdle();
        return;
      }

      idleAnim = null;
      idleAnimFrame = 0;

      if (idleTime > 1) {
        setSprite('alert', 0);
        idleTime = Math.min(idleTime, 7);
        idleTime -= 1;
        return;
      }

      let direction = '';
      direction += diffY / distance > 0.5 ? 'N' : '';
      direction += diffY / distance < -0.5 ? 'S' : '';
      direction += diffX / distance > 0.5 ? 'W' : '';
      direction += diffX / distance < -0.5 ? 'E' : '';
      setSprite(direction || 'idle', frameCount);

      posX -= (diffX / distance) * PET_SPEED;
      posY -= (diffY / distance) * PET_SPEED;

      posX = Math.min(Math.max(16, posX), window.innerWidth - 16);
      posY = Math.min(Math.max(16, posY), window.innerHeight - 16);

      el.style.left = `${posX - 16}px`;
      el.style.top = `${posY - 16}px`;
    };

    const onMouseMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
    };

    const onBeforeUnload = () => {
      try {
        window.localStorage.setItem('oneko-pos', JSON.stringify({ posX, posY }));
      } catch {
        // ignore
      }
    };

    const tick = (timestamp: number) => {
      if (!lastTimestamp) lastTimestamp = timestamp;
      if (timestamp - lastTimestamp > 100) {
        lastTimestamp = timestamp;
        step();
      }
      rafId = window.requestAnimationFrame(tick);
    };

    document.addEventListener('mousemove', onMouseMove);
    window.addEventListener('beforeunload', onBeforeUnload);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('beforeunload', onBeforeUnload);
      window.cancelAnimationFrame(rafId);
      onBeforeUnload();
    };
  }, [canShow, enabled]);

  if (!canShow || !enabled) return null;

  return (
    <div
      ref={elRef}
      id="oneko"
      aria-hidden="true"
      style={{
        width: '32px',
        height: '32px',
        position: 'fixed',
        pointerEvents: 'none',
        imageRendering: 'pixelated',
        backgroundImage: `url(${activePet.sprite})`,
        zIndex: 9999,
      }}
    />
  );
}
