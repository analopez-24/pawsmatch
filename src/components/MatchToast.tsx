import { AnimatePresence, motion } from 'framer-motion';
import type { PetProfile } from '../types/pet';

interface MatchToastProps {
  pet: PetProfile | null;
}

export function MatchToast({ pet }: MatchToastProps) {
  return (
    <AnimatePresence>
      {pet && (
        <motion.div
          key={pet.id}
          initial={{ y: -80, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -80, opacity: 0, scale: 0.8 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className="fixed top-5 left-1/2 -translate-x-1/2 z-50 
            bg-gradient-to-r from-warm-400 to-warm-500 text-white
            px-6 py-3 rounded-full shadow-xl font-semibold text-base
            whitespace-nowrap flex items-center gap-2"
        >
          ❤️ ¡Match con {pet.name}!
        </motion.div>
      )}
    </AnimatePresence>
  );
}
