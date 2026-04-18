import { useState, useEffect, useCallback, useRef } from 'react';
import type { Pet, PetProfile } from '../types/pet';
import { buildPetProfiles, buildPetProfile } from '../services/petProvider';

const BUFFER_SIZE = 3;

export function usePetStack(pets: Pet[]) {
  const [stack, setStack] = useState<PetProfile[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    setIsLoading(true);
    setStack([]);

    const initStack = async () => {
      try {
        const initial = pets.slice(0, BUFFER_SIZE);
        const profiles = await buildPetProfiles(initial);
        setStack(profiles);
      } catch (err) {
        console.error('Failed to init stack:', err);
      } finally {
        setIsLoading(false);
      }
    };

    initStack();
  }, [pets]);

  // Reset when pets array changes (filter change)
  const resetRef = useRef(false);
  useEffect(() => {
    if (!resetRef.current) { resetRef.current = true; return; }
    initialized.current = false;
    setIsLoading(true);
    setStack([]);

    const initStack = async () => {
      try {
        const initial = pets.slice(0, BUFFER_SIZE);
        const profiles = await buildPetProfiles(initial);
        setStack(profiles);
      } catch (err) {
        console.error('Failed to reset stack:', err);
      } finally {
        setIsLoading(false);
      }
    };

    initStack();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pets]);

  const seenCount = useRef(0);

  const advance = useCallback(() => {
    seenCount.current += 1;
    setStack(prev => {
      if (prev.length === 0) return prev;
      const [, ...rest] = prev;
      return rest;
    });

    // Prefetch next in background
    const nextIndex = seenCount.current + BUFFER_SIZE - 1;
    if (nextIndex < pets.length) {
      buildPetProfile(pets[nextIndex]).then(profile => {
        setStack(prev => [...prev, profile]);
      });
    }
  }, [pets]);

  return {
    currentPet: stack[0] ?? null,
    nextPet: stack[1] ?? null,
    isLoading: isLoading && stack.length === 0,
    isEmpty: !isLoading && stack.length === 0,
    advance,
  };
}
