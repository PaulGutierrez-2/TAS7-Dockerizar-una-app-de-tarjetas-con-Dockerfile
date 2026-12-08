import type { PokemonCardData } from '../types/pokemon';

interface PokemonCardProps {
  pokemon: PokemonCardData;
}

const TYPE_LABELS_ES: Record<string, string> = {
  grass: 'Planta',
  poison: 'Veneno',
  fire: 'Fuego',
  flying: 'Volador',
  water: 'Agua',
  bug: 'Bicho',
  normal: 'Normal',
};

function formatDexNumber(id: number): string {
  return `#${String(id).padStart(3, '0')}`;
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  const primaryType = pokemon.types[0] ?? 'normal';

  return (
    <article className={`pokemon-card type-accent-${primaryType}`}>
      <div className="pokemon-card-media">
        <span className="pokemon-dex-number">{formatDexNumber(pokemon.id)}</span>
        {pokemon.imageUrl ? (
          <img
            src={pokemon.imageUrl}
            alt={`Ilustración oficial de ${pokemon.name}`}
            className="pokemon-image"
            loading="lazy"
          />
        ) : (
          <div className="pokemon-image-fallback">Sin imagen</div>
        )}
      </div>

      <div className="pokemon-card-body">
        <div className="pokemon-card-header">
          <h2 className="pokemon-name">{pokemon.name}</h2>
          <div className="pokemon-types" aria-label="Tipos del Pokémon">
            {pokemon.types.map((type) => (
              <span key={type} className={`type-badge type-${type}`}>
                {TYPE_LABELS_ES[type] ?? type}
              </span>
            ))}
          </div>
        </div>

        <p className="pokemon-description">{pokemon.description}</p>
      </div>
    </article>
  );
}
