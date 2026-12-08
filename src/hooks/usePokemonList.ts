import { useCallback, useEffect, useState } from 'react';
import { fetchTenPokemon } from '../services/pokeApi';
import type { PokemonCardData } from '../types/pokemon';

interface UsePokemonListState {
  pokemon: PokemonCardData[];
  isLoading: boolean;
  error: string | null;
  reload: () => void;
}

/** Loads and manages the 10 Pokémon cards with cancellation safety. */
export function usePokemonList(): UsePokemonListState {
  const [pokemon, setPokemon] = useState<PokemonCardData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [requestTick, setRequestTick] = useState<number>(0);

  const reload = useCallback(() => {
    setRequestTick((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError(null);

    fetchTenPokemon(controller.signal)
      .then((cards) => {
        if (!controller.signal.aborted) {
          setPokemon(cards);
          setIsLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
        if (!controller.signal.aborted) {
          const message =
            err instanceof Error
              ? err.message
              : 'Ocurrió un error inesperado al cargar los Pokémon.';
          setError(message);
          setIsLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [requestTick]);

  return { pokemon, isLoading, error, reload };
}
