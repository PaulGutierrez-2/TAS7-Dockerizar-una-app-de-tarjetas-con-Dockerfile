import { PokemonGrid } from './components/PokemonGrid';
import { env } from './config/env';
import { usePokemonList } from './hooks/usePokemonList';

export function App() {
  const { pokemon, isLoading, error, reload } = usePokemonList();
  const countLabel = isLoading ? 'Cargando...' : `${pokemon.length} Pokémon`;

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-content">
          <div>
            <span className="eyebrow">React + Vite + Docker + Nginx</span>
            <h1>Pokédex Dockerizada</h1>
            <p className="subtitle">
              Catálogo visual de los primeros 10 Pokémon consumidos desde la
              PokeAPI mediante variables de entorno en compilación.
            </p>
          </div>
          <div className="status-pill" aria-live="polite">
            <span className="status-dot" />
            <span>{countLabel}</span>
          </div>
        </div>
      </header>

      <main className="app-main">
        <PokemonGrid
          pokemon={pokemon}
          isLoading={isLoading}
          error={error}
          onRetry={reload}
        />
      </main>

      <footer className="app-footer">
        <span>
          API configurada: <code>{env.pokeApiBaseUrl}</code>
        </span>
        <span>Contenedor servido con Nginx en puerto 80</span>
      </footer>
    </div>
  );
}

export default App;
