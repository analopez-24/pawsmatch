import { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { MapPin, Clock } from 'lucide-react';
import type { PetProfile } from '../types/pet';

interface PetCardProps {
  pet: PetProfile;
  onLike: () => void;
  onPass: () => void;
  isTop: boolean;
  index: number;
}

const TYPE_EMOJI: Record<string, string> = {
  Perro: '🐶', Gato: '🐱', Conejo: '🐰', Ave: '🦜',
};

export function PetCard({ pet, onLike, onPass, isTop, index }: PetCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-18, 18]);
  const likeOpacity = useTransform(x, [30, 120], [0, 1]);
  const passOpacity = useTransform(x, [-120, -30], [1, 0]);
  const cardScale = useTransform(x, [-200, 0, 200], [0.95, 1, 0.95]);

  const [isDragging, setIsDragging] = useState(false);
  const constraintsRef = useRef(null);

  const stackOffset = index === 0 ? 0 : index === 1 ? 6 : 12;
  const stackRotate = index === 0 ? 0 : index === 1 ? 1.5 : -2;
  const stackScale = index === 0 ? 1 : index === 1 ? 0.97 : 0.94;

  async function handleDragEnd(_: unknown, info: { offset: { x: number } }) {
    setIsDragging(false);
    if (info.offset.x > 100) {
      await animate(x, 600, { duration: 0.3 });
      onLike();
    } else if (info.offset.x < -100) {
      await animate(x, -600, { duration: 0.3 });
      onPass();
    } else {
      animate(x, 0, { type: 'spring', stiffness: 300, damping: 25 });
    }
  }

  return (
    <motion.div
      ref={constraintsRef}
      style={{
        x: isTop ? x : 0,
        rotate: isTop ? rotate : stackRotate,
        scale: isTop ? cardScale : stackScale,
        zIndex: 10 - index,
        translateY: stackOffset,
      }}
      drag={isTop ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={handleDragEnd}
      whileTap={isTop ? { cursor: 'grabbing' } : {}}
      className={`absolute inset-0 rounded-3xl overflow-hidden shadow-2xl bg-white
        ${isTop ? 'cursor-grab' : 'pointer-events-none'}`}
    >
      {/* Pet Image */}
      <div className="relative h-[62%] overflow-hidden">
        <img
          src={pet.imageUrl}
          alt={pet.name}
          draggable={false}
          className="w-full h-full object-cover select-none"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

        {/* LIKE badge */}
        {isTop && (
          <motion.div
            style={{ opacity: likeOpacity }}
            className="absolute top-8 left-6 px-4 py-2 rounded-2xl border-[3px] border-friendly-500 bg-white/90 rotate-[-12deg]"
          >
            <span className="font-bold text-friendly-600 text-lg tracking-wide">❤️ MATCH</span>
          </motion.div>
        )}

        {/* PASS badge */}
        {isTop && (
          <motion.div
            style={{ opacity: passOpacity }}
            className="absolute top-8 right-6 px-4 py-2 rounded-2xl border-[3px] border-red-400 bg-white/90 rotate-[12deg]"
          >
            <span className="font-bold text-red-500 text-lg tracking-wide">✕ PASAR</span>
          </motion.div>
        )}

        {/* Name on image */}
        <div className="absolute bottom-4 left-5 right-5">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-white font-bold text-3xl drop-shadow-lg leading-tight">{pet.name}</h2>
              <div className="flex items-center gap-1.5 mt-1">
                <Clock size={13} className="text-white/80" />
                <span className="text-white/80 text-sm">{pet.age}</span>
              </div>
            </div>
            <span className="text-2xl bg-white/20 backdrop-blur-sm rounded-xl px-3 py-1.5">
              {TYPE_EMOJI[pet.type]}
            </span>
          </div>
        </div>
      </div>

      {/* Card Info */}
      <div className="p-5 h-[38%] flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full bg-warm-100 text-warm-700 text-xs font-semibold">
              {pet.type}
            </span>
            <div className="flex items-center gap-1 text-warm-500">
              <MapPin size={13} />
              <span className="text-xs font-medium">{pet.location}</span>
            </div>
          </div>
          <p className="text-warm-700 text-sm leading-relaxed line-clamp-3">
            {pet.bio.split('\n')[0]}
          </p>
        </div>

        {isTop && !isDragging && (
          <p className="text-warm-400 text-xs text-center mt-1">
            ← Desliza para pasar · Desliza para match →
          </p>
        )}
      </div>
    </motion.div>
  );
}
