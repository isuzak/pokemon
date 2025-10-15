'use client';

import { Pokemon } from '@/types/pokemon';
import { typeTranslations } from '@/utils/translations';
import Image from 'next/image';

interface PokemonCardProps {
  pokemon: Pokemon;
  onClick: () => void;
}

const typeColors: { [key: string]: string } = {
  normal: 'bg-gray-400',
  fire: 'bg-red-500',
  water: 'bg-blue-500',
  electric: 'bg-yellow-400',
  grass: 'bg-green-500',
  ice: 'bg-blue-300',
  fighting: 'bg-red-700',
  poison: 'bg-purple-500',
  ground: 'bg-yellow-600',
  flying: 'bg-indigo-400',
  psychic: 'bg-pink-500',
  bug: 'bg-green-600',
  rock: 'bg-yellow-800',
  ghost: 'bg-purple-700',
  dragon: 'bg-indigo-700',
  dark: 'bg-gray-800',
  steel: 'bg-gray-500',
  fairy: 'bg-pink-300',
};

export default function PokemonCard({ pokemon, onClick }: PokemonCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 cursor-pointer hover:shadow-xl transition-shadow duration-200 hover:scale-105 transform"
    >
      <div className="relative w-full h-48 mb-2">
        <Image
          src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default}
          alt={pokemon.name}
          fill
          className="object-contain"
          unoptimized
        />
      </div>
      <div className="text-center">
        <p className="text-gray-500 text-sm">#{pokemon.id.toString().padStart(3, '0')}</p>
        <h3 className="text-xl font-bold capitalize mb-2">{pokemon.name}</h3>
        <div className="flex justify-center gap-2">
          {pokemon.types.map((type) => (
            <span
              key={type.type.name}
              className={`${typeColors[type.type.name]} text-white px-3 py-1 rounded-full text-sm`}
            >
              {typeTranslations[type.type.name] || type.type.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
