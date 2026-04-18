import type { Pet, PetProfile } from '../types/pet';

const DOG_API_BASE = 'https://dog.ceo/api/breed';
const FALLBACK_IMAGE = 'https://images.dog.ceo/breeds/retriever-golden/n02099601_3004.jpg';

const DOG_BREED_MAP: Record<string, string> = {
  'retriever-golden': 'retriever-golden',
  'labrador': 'labrador',
  'rottweiler': 'rottweiler',
  'pug': 'pug',
  'beagle': 'beagle',
  'boxer': 'boxer',
  'dalmatian': 'dalmatian',
  'shiba': 'shiba',
  'husky': 'husky',
  'hound': 'hound-english',
  'samoyed': 'samoyed',
  'spitz': 'spitz-japanese',
  'persian': 'retriever-golden',
  'siamese': 'retriever-golden',
  'maine-coon': 'retriever-golden',
};

interface DogApiResponse {
  message: string;
  status: string;
}

export async function fetchPetImage(breed: string): Promise<string> {
  const apiBreed = DOG_BREED_MAP[breed] ?? 'retriever-golden';
  try {
    const res = await fetch(`${DOG_API_BASE}/${apiBreed}/images/random`);
    if (!res.ok) return FALLBACK_IMAGE;
    const data: DogApiResponse = await res.json();
    return data.status === 'success' && data.message ? data.message : FALLBACK_IMAGE;
  } catch {
    return FALLBACK_IMAGE;
  }
}

export async function buildPetProfile(pet: Pet): Promise<PetProfile> {
  const imageUrl = await fetchPetImage(pet.breed);
  return { ...pet, imageUrl };
}

export async function buildPetProfiles(pets: Pet[]): Promise<PetProfile[]> {
  return Promise.all(pets.map(buildPetProfile));
}
