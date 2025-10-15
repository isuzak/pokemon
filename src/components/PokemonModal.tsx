'use client';

import { Pokemon } from '@/types/pokemon';
import { typeTranslations, abilityTranslations, statTranslations } from '@/utils/translations';
import Image from 'next/image';

interface PokemonModalProps {
  pokemon: Pokemon | null;
  onClose: () => void;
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

export default function PokemonModal({ pokemon, onClose }: PokemonModalProps) {
  if (!pokemon) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-3xl font-bold capitalize">{pokemon.name}</h2>
              <p className="text-gray-500">#{pokemon.id.toString().padStart(3, '0')}</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-2xl"
            >
              ×
            </button>
          </div>

          <div className="relative w-full h-64 mb-6">
            <Image
              src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default}
              alt={pokemon.name}
              fill
              className="object-contain"
              unoptimized
            />
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-bold mb-2">タイプ</h3>
            <div className="flex gap-2">
              {pokemon.types.map((type) => (
                <span
                  key={type.type.name}
                  className={`${typeColors[type.type.name]} text-white px-4 py-2 rounded-full`}
                >
                  {typeTranslations[type.type.name] || type.type.name}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <h3 className="text-xl font-bold mb-2">身長</h3>
              <p>{(pokemon.height / 10).toFixed(1)} m</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">体重</h3>
              <p>{(pokemon.weight / 10).toFixed(1)} kg</p>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-bold mb-2">特性</h3>
            <div className="flex flex-wrap gap-2">
              {pokemon.abilities.map((ability, index) => (
                <span
                  key={index}
                  className="bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded-full"
                >
                  {abilityTranslations[ability.ability.name] || ability.ability.name}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-2">ステータス</h3>
            <div className="space-y-2">
              {pokemon.stats.map((stat) => (
                <div key={stat.stat.name}>
                  <div className="flex justify-between mb-1">
                    <span>{statTranslations[stat.stat.name] || stat.stat.name}</span>
                    <span className="font-bold">{stat.base_stat}</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${(stat.base_stat / 255) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
