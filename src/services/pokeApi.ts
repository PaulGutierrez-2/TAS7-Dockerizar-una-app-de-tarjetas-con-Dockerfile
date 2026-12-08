import { env } from '../config/env';
import type {
  PokemonCardData,
  PokemonDetailResponse,
  PokemonListResponse,
  PokemonSpeciesResponse,
} from '../types/pokemon';

export const POKEMON_LIMIT = 10;

/** Normalizes PokeAPI flavor text by removing form-feed and line breaks. */
function sanitizeDescription(text: string): string {
  return text
    .replace(/[\n\f\r]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/** Selects the best available description, preferring Spanish over English. */
function extractDescription(species: PokemonSpeciesResponse): string {
  const spanishEntry = species.flavor_text_entries.find(
    (entry) => entry.language.name === 'es'
  );
  if (spanishEntry) {
    return sanitizeDescription(spanishEntry.flavor_text);
  }

  const englishEntry = species.flavor_text_entries.find(
    (entry) => entry.language.name === 'en'
  );
  if (englishEntry) {
    return sanitizeDescription(englishEntry.flavor_text);
  }

  return 'Descripción no disponible.';
}

async function fetchJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`Error al consultar ${url} (HTTP ${response.status}).`);
  }
  return (await response.json()) as T;
}

/** Fetches the first 10 Pokémon with artwork and Spanish descriptions from PokeAPI. */
export async function fetchTenPokemon(signal?: AbortSignal): Promise<PokemonCardData[]> {
  const listUrl = `${env.pokeApiBaseUrl}/pokemon?limit=${POKEMON_LIMIT}&offset=0`;
  const listData = await fetchJson<PokemonListResponse>(listUrl, signal);

  const cards = await Promise.all(
    listData.results.slice(0, POKEMON_LIMIT).map(async (item): Promise<PokemonCardData> => {
      const detail = await fetchJson<PokemonDetailResponse>(
        `${env.pokeApiBaseUrl}/pokemon/${item.name}`,
        signal
      );
      const species = await fetchJson<PokemonSpeciesResponse>(
        `${env.pokeApiBaseUrl}/pokemon-species/${detail.id}`,
        signal
      );

      const imageUrl =
        detail.sprites.other?.['official-artwork']?.front_default ??
        detail.sprites.front_default ??
        '';

      return {
        id: detail.id,
        name: detail.name,
        imageUrl,
        description: extractDescription(species),
        types: detail.types
          .slice()
          .sort((a, b) => a.slot - b.slot)
          .map((entry) => entry.type.name),
      };
    })
  );

  return cards.sort((a, b) => a.id - b.id);
}
