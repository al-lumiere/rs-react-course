import { describe, expect, it, vi, afterEach } from 'vitest';
import { fetchCharacters, fetchCharacterById } from './characters';
import type { CharactersResponse, Character } from './characters';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('fetchCharacters', () => {
  it('Возвращает список персонажей', async () => {
    const testResponse: CharactersResponse = {
      info: {
        count: 1,
        pages: 1,
        next: null,
        prev: null,
      },
      results: [
        {
          id: 0,
          name: 'Rick',
          status: 'Alive',
          species: '',
          type: '',
          gender: 'Female',
          origin: {
            name: '',
            url: '',
          },
          location: {
            name: '',
            url: '',
          },
          image: '',
          episode: [''],
          url: '',
          created: '',
        },
      ],
    };

    const controller = new AbortController();

    const spy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify(testResponse), {
        status: 200,
      }),
    );

    const res = await fetchCharacters(1, 'Rick', controller.signal);

    expect(res).toEqual(testResponse);
    expect(spy).toHaveBeenCalledWith(
      new URL('https://rickandmortyapi.com/api/character?page=1&name=Rick'),
      { signal: controller.signal },
    );
  });

  it('Возвращает пустой список', async () => {
    const testResponse: CharactersResponse = {
      info: {
        count: 0,
        pages: 0,
        next: null,
        prev: null,
      },
      results: [],
    };

    const controller = new AbortController();

    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(null, {
        status: 404,
      }),
    );

    const res = await fetchCharacters(1, 'Rick', controller.signal);

    expect(res).toEqual(testResponse);
  });

  it('Выбрасывает ошибку', async () => {
    const testError = 'Response status: 500';

    const controller = new AbortController();

    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(null, {
        status: 500,
      }),
    );

    await expect(fetchCharacters(1, 'Rick', controller.signal)).rejects.toThrow(testError);
  });
});

describe('fetchCharacterById', () => {
  it('Возвращает персонажа', async () => {
    const testResponse: Character = {
      id: 1,
      name: 'Rick',
      status: 'Alive',
      species: '',
      type: '',
      gender: 'Female',
      origin: {
        name: '',
        url: '',
      },
      location: {
        name: '',
        url: '',
      },
      image: '',
      episode: [''],
      url: '',
      created: '',
    };

    const controller = new AbortController();

    const spy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify(testResponse), {
        status: 200,
      }),
    );

    const res = await fetchCharacterById(1, controller.signal);

    expect(res).toEqual(testResponse);
    expect(spy).toHaveBeenCalledWith(new URL('https://rickandmortyapi.com/api/character/1'), {
      signal: controller.signal,
    });
  });

  it('Возвращает null', async () => {
    const controller = new AbortController();

    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(null, {
        status: 404,
      }),
    );

    const res = await fetchCharacterById(1, controller.signal);

    expect(res).toEqual(null);
  });

  it('Выбрасывает ошибку', async () => {
    const testError = 'Response status: 500';

    const controller = new AbortController();

    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(null, {
        status: 500,
      }),
    );

    await expect(fetchCharacterById(1, controller.signal)).rejects.toThrow(testError);
  });
});
