import { POKEMON_LIMIT } from '../services/pokeApi';
import type { PokemonCardData } from '../types/pokemon';
import { PokemonCard } from './PokemonCard';

interface PokemonGridProps {
  pokemon: PokemonCardData[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
}

export function PokemonGrid({
  pokemon,
  isLoading,
  error,
  onRetry,
}: PokemonGridProps) {
  if (isLoading) {
    return (
      <section className="pokemon-grid" aria-label="Cargando tarjetas Pokémon">
        {Array.from({ length: POKEMON_LIMIT }, (_, index) => (
          <div key={index} className="pokemon-skeleton" aria-hidden="true">
            <div className="skeleton-media" />
            <div className="skeleton-line skeleton-title" />
            <div className="skeleton-line" />
            <div className="skeleton-line skeleton-short" />
          </div>
        ))}
      </section>
    );
  }

  if (error) {
    return (
      <div className="error-banner" role="alert">
        <h2>No se pudieron cargar los Pokémon</h2>
        <p>{error}</p>
        <button type="button" className="retry-button" onClick={onRetry}>
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <section className="pokemon-grid" aria-label="Listado de 10 Pokémon">
      {pokemon.map((item) => (
        <PokemonCard key={item.id} pokemon={item} />
      ))}
    </section>
  );
}
