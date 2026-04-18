import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Heart } from 'lucide-react';
import type { PetProfile } from '../types/pet';

interface MatchesListProps {
  matches: PetProfile[];
}

const TYPE_EMOJI: Record<string, string> = {
  Perro: '🐶', Gato: '🐱', Conejo: '🐰', Ave: '🦜',
};

export function MatchesList({ matches }: MatchesListProps) {
  if (matches.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 gap-3 text-center py-16">
        <span className="text-5xl">🐾</span>
        <p className="text-warm-700 font-semibold text-lg">Aún no tienes matches</p>
        <p className="text-warm-400 text-sm">¡Explora mascotas y da like a las que te gusten!</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 px-5 pb-6">
      <div className="flex items-center gap-2 mb-1">
        <Heart size={18} className="text-warm-500 fill-warm-500" />
        <h2 className="text-warm-700 font-bold text-lg">{matches.length} {matches.length === 1 ? 'match' : 'matches'}</h2>
      </div>
      <AnimatePresence>
        {matches.map((pet, i) => (
          <motion.div
            key={pet.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center gap-4 p-4 rounded-2xl
              bg-white/70 backdrop-blur-sm border border-white/90
              shadow-sm"
          >
            <div
              className="w-14 h-14 rounded-xl flex-shrink-0 bg-warm-100 bg-cover bg-center"
              style={{ backgroundImage: `url('${pet.imageUrl}')` }}
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-bold text-warm-900">{pet.name}</span>
                <span className="text-base">{TYPE_EMOJI[pet.type]}</span>
              </div>
              <div className="flex items-center gap-1 mt-0.5">
                <MapPin size={11} className="text-warm-400" />
                <span className="text-xs text-warm-500">{pet.location}</span>
              </div>
              <p className="text-xs text-warm-400 mt-1 truncate">{pet.bio.split('\n')[0]}</p>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
