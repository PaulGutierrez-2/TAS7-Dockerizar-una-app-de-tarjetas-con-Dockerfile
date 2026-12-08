const rawBaseUrl = import.meta.env.VITE_POKEAPI_BASE_URL;

if (typeof rawBaseUrl !== 'string' || rawBaseUrl.trim().length === 0) {
  throw new Error(
    'La variable de entorno VITE_POKEAPI_BASE_URL no está configurada. Verifica tu archivo .env o los build args de Docker.'
  );
}

const pokeApiBaseUrl = rawBaseUrl.trim().replace(/\/+$/, '');

export const env = {
  pokeApiBaseUrl,
} as const;
