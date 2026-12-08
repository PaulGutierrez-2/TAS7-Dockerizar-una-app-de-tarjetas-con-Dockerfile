export interface PokemonCardData {
  id: number;
  name: string;
  imageUrl: string;
  description: string;
  types: string[];
}

export interface PokemonListItem {
  name: string;
  url: string;
}

export interface PokemonListResponse {
  results: PokemonListItem[];
}

export interface PokemonDetailResponse {
  id: number;
  name: string;
  sprites: {
    front_default: string | null;
    other?: {
      'official-artwork'?: {
        front_default: string | null;
      };
    };
  };
  types: Array<{
    slot: number;
    type: {
      name: string;
    };
  }>;
}

export interface PokemonFlavorTextEntry {
  flavor_text: string;
  language: {
    name: string;
  };
}

export interface PokemonSpeciesResponse {
  id: number;
  flavor_text_entries: PokemonFlavorTextEntry[];
}
