export type Character = {
  id: number;
  name: string;
  status: 'Alive' | 'Dead' | 'unknown';
  species: string;
  type: string;
  gender: 'Female' | 'Male' | 'Genderless' | 'unknown';
  origin: {
    name: string;
    url: string;
  };
  location: {
    name: string;
    url: string;
  };
  image: string;
  episode: string[];
  url: string;
  created: string;
};

export type CharactersResponse = {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: Character[];
};

export async function fetchCharacters(
  page: number,
  name: string,
  signal: AbortSignal,
): Promise<CharactersResponse> {
  const url = new URL('https://rickandmortyapi.com/api/character');
  url.searchParams.set('page', `${page}`);
  url.searchParams.set('name', `${name}`);

  const response = await fetch(url, { signal });

  if (response.status === 404) {
    return {
      info: {
        count: 0,
        pages: 0,
        next: null,
        prev: null,
      },
      results: [],
    };
  }

  if (!response.ok) {
    throw new Error(`Response status: ${response.status}`);
  }

  return await response.json();
}

export async function fetchCharacterById(
  id: number,
  signal: AbortSignal,
): Promise<Character | null> {
  const url = new URL(`https://rickandmortyapi.com/api/character/${id}`);

  const response = await fetch(url, { signal });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Response status: ${response.status}`);
  }

  return await response.json();
}
