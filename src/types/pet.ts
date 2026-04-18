export type PetType = 'Perro' | 'Gato' | 'Conejo' | 'Ave';

export interface Pet {
  id: number;
  name: string;
  type: PetType;
  location: string;
  breed: string;
  age: string;
  bio: string;
}

export interface PetProfile extends Pet {
  imageUrl: string;
}
