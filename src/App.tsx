import { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Search, SlidersHorizontal, X, Check } from 'lucide-react';
import { PetCard } from './components/PetCard';
import { MatchesList } from './components/MatchesList';
import { MatchToast } from './components/MatchToast';
import { usePetStack } from './hooks/usePetStack';
import { pets as allPets, LOCATIONS, PET_TYPES } from './data/pets';
import type { PetProfile } from './types/pet';

type Tab = 'browse' | 'matches';

export default function App() {
  const [tab, setTab] = useState<Tab>('browse');
  const [matches, setMatches] = useState<PetProfile[]>([]);
  const [toastPet, setToastPet] = useState<PetProfile | null>(null);
  const [filterType, setFilterType] = useState<string>('Todos');
  const [filterLocation, setFilterLocation] = useState<string>('Todas');
  const [showFilters, setShowFilters] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const filteredPets = useMemo(() => {
    return allPets.filter(p => {
      const typeOk = filterType === 'Todos' || p.type === filterType;
      const locOk = filterLocation === 'Todas' || p.location === filterLocation;
      return typeOk && locOk;
    });
  }, [filterType, filterLocation]);

  const { currentPet, nextPet, isLoading, isEmpty, advance } = usePetStack(filteredPets);

  function handleLike() {
    if (!currentPet) return;
    const pet = currentPet;
    advance();
    if (!matches.find(m => m.id === pet.id)) {
      setMatches(prev => [pet, ...prev]);
      showToast(pet);
    }
  }

  function handlePass() {
    advance();
  }

  function showToast(pet: PetProfile) {
    clearTimeout(toastTimer.current);
    setToastPet(pet);
    toastTimer.current = setTimeout(() => setToastPet(null), 2500);
  }

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const activeFilters = (filterType !== 'Todos' ? 1 : 0) + (filterLocation !== 'Todas' ? 1 : 0);

  return (
    <div className="min-h-dvh bg-warm-50 flex flex-col max-w-[430px] mx-auto relative overflow-hidden">
      {/* Background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-warm-200/50 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-friendly-100/60 blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 pt-5 pb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🐾</span>
          <h1 className="font-bold text-2xl text-warm-800 tracking-tight">
            Paws<span className="text-warm-500">Match</span>
          </h1>
        </div>
        <button
          onClick={() => setTab('matches')}
          className="flex items-center gap-2 bg-warm-500 text-white px-4 py-2 rounded-full
            text-sm font-semibold shadow-lg shadow-warm-300/40 active:scale-95 transition-transform"
        >
          <Heart size={15} className="fill-white" />
          <span>{matches.length}</span>
        </button>
      </header>

      {/* Tabs */}
      <div className="relative z-10 flex mx-5 mb-4 bg-white/60 backdrop-blur-sm rounded-2xl p-1 border border-white/80 shadow-sm">
        {(['browse', 'matches'] as Tab[]).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2
              ${tab === t ? 'bg-white text-warm-700 shadow-sm' : 'text-warm-400'}`}
          >
            {t === 'browse'
              ? <><Search size={14} /> Explorar</>
              : <><Heart size={14} /> Matches {matches.length > 0 && (
                  <span className="bg-warm-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {matches.length}
                  </span>
                )}</>
            }
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* Browse Tab */}
        {tab === 'browse' && (
          <motion.div
            key="browse"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex flex-col flex-1 relative z-10"
          >
            {/* Filter bar */}
            <div className="px-5 mb-3 flex items-center gap-2 flex-wrap">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium border transition-all
                  ${activeFilters > 0
                    ? 'bg-warm-500 text-white border-warm-500 shadow-md'
                    : 'bg-white/70 text-warm-600 border-white/80'
                  }`}
              >
                <SlidersHorizontal size={14} />
                Filtros
                {activeFilters > 0 && (
                  <span className="bg-white/30 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                    {activeFilters}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {showFilters && (
                  <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    exit={{ opacity: 0, scaleX: 0 }}
                    style={{ originX: 0 }}
                    className="flex gap-2"
                  >
                    <select
                      value={filterType}
                      onChange={e => setFilterType(e.target.value)}
                      className="px-3 py-2 rounded-xl text-sm border border-warm-200 bg-white text-warm-700 outline-none"
                    >
                      <option value="Todos">🐾 Todos</option>
                      {PET_TYPES.map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    <select
                      value={filterLocation}
                      onChange={e => setFilterLocation(e.target.value)}
                      className="px-3 py-2 rounded-xl text-sm border border-warm-200 bg-white text-warm-700 outline-none"
                    >
                      <option value="Todas">📍 Todas</option>
                      {LOCATIONS.map(l => (
                        <option key={l} value={l}>{l}</option>
                      ))}
                    </select>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Card Stack */}
            <div className="flex-1 flex items-center justify-center px-5">
              <div className="relative w-full max-w-[360px] h-[440px]">
                {isLoading && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-3xl bg-white/70 backdrop-blur-sm border border-white/80 shadow-xl">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
                      className="w-10 h-10 border-4 border-warm-200 border-t-warm-500 rounded-full"
                    />
                    <p className="text-warm-500 text-sm font-medium">Cargando mascotas...</p>
                  </div>
                )}

                {isEmpty && !isLoading && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center rounded-3xl bg-white/70 backdrop-blur-sm border border-white/80 shadow-xl p-8">
                    <span className="text-5xl">🐾</span>
                    <p className="font-bold text-warm-700 text-xl">¡Has visto a todos!</p>
                    <p className="text-warm-400 text-sm">Cambia los filtros para ver más mascotas.</p>
                  </div>
                )}

                <AnimatePresence>
                  {nextPet && (
                    <PetCard key={`next-${nextPet.id}`} pet={nextPet} onLike={handleLike} onPass={handlePass} isTop={false} index={1} />
                  )}
                </AnimatePresence>
                <AnimatePresence>
                  {currentPet && (
                    <PetCard key={`curr-${currentPet.id}`} pet={currentPet} onLike={handleLike} onPass={handlePass} isTop={true} index={0} />
                  )}
                </AnimatePresence>

                {nextPet && <img src={nextPet.imageUrl} alt="" className="hidden" aria-hidden />}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-center gap-8 py-6">
              <motion.button
                whileTap={{ scale: 0.88 }}
                whileHover={{ scale: 1.08 }}
                onClick={handlePass}
                disabled={!currentPet}
                aria-label="Pasar"
                className="w-16 h-16 rounded-full bg-white border-2 border-red-200 text-red-400
                  flex items-center justify-center shadow-lg shadow-red-50
                  disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <X size={28} strokeWidth={2.5} />
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.88 }}
                whileHover={{ scale: 1.08 }}
                onClick={handleLike}
                disabled={!currentPet}
                aria-label="Me gusta"
                className="w-20 h-20 rounded-full bg-gradient-to-br from-warm-400 to-warm-600 text-white
                  flex items-center justify-center shadow-xl shadow-warm-300/50
                  disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Heart size={32} className="fill-white" />
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.88 }}
                whileHover={{ scale: 1.08 }}
                onClick={handleLike}
                disabled={!currentPet}
                aria-label="Adoptar"
                className="w-16 h-16 rounded-full bg-white border-2 border-friendly-200 text-friendly-500
                  flex items-center justify-center shadow-lg shadow-friendly-50
                  disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Check size={26} strokeWidth={2.5} />
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Matches Tab */}
        {tab === 'matches' && (
          <motion.div
            key="matches"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="flex flex-col flex-1 overflow-y-auto relative z-10"
          >
            <MatchesList matches={matches} />
          </motion.div>
        )}
      </AnimatePresence>

      <MatchToast pet={toastPet} />
    </div>
  );
}
