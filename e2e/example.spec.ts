import { test, expect } from '@playwright/test';
import type { Character, CharactersResponse } from '../src/api/characters';

const rick: Character = {
  id: 1,
  name: 'Rick Sanchez',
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

const morty: Character = {
  ...rick,
  id: 2,
  name: 'Morty Smith',
};

const summer: Character = {
  ...rick,
  id: 3,
  name: 'Summer Smith',
};

const firstPage: CharactersResponse = {
  info: {
    count: 3,
    pages: 2,
    next: 'https://rickandmortyapi.com/api/character?page=2&name=',
    prev: null,
  },
  results: [rick, morty],
};

const secondPage: CharactersResponse = {
  info: {
    count: 3,
    pages: 2,
    next: null,
    prev: 'https://rickandmortyapi.com/api/character?page=1&name=',
  },
  results: [summer],
};

const searchResult: CharactersResponse = {
  info: {
    count: 1,
    pages: 1,
    next: null,
    prev: null,
  },
  results: [morty],
};

test.beforeEach(async ({ page }) => {
  await page.route('https://rickandmortyapi.com/api/character?page=1&name=', async (route) => {
    await route.fulfill({ json: firstPage });
  });

  await page.route('https://rickandmortyapi.com/api/character?page=2&name=', async (route) => {
    await route.fulfill({ json: secondPage });
  });

  await page.route('https://rickandmortyapi.com/api/character?page=1&name=Morty', async (route) => {
    await route.fulfill({ json: searchResult });
  });

  await page.route('https://rickandmortyapi.com/api/character/1', async (route) => {
    await route.fulfill({ json: rick });
  });
});

test('Страница загружается и показывается заголовок', async ({ page }) => {
  await page.goto('/characters');
  await expect(page.getByRole('heading', { name: 'Каталог персонажей' })).toBeVisible();

  const linkPage = page.getByRole('link', { name: 'Страница 2' });
  await linkPage.click();

  await expect(page).toHaveURL(/page=2/);
  await expect(page.getByRole('link', { name: 'Summer Smith' })).toBeVisible();
  await expect(linkPage).toHaveAttribute('aria-current', 'page');
});

test('Открытие и закрытие карточки с деталями персонажа', async ({ page }) => {
  await page.goto('/characters');

  const linkCharacter = page.getByRole('link', { name: 'Rick Sanchez' });
  await linkCharacter.click();

  await expect(page).toHaveURL(/characters\/1/);
  await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();

  const linkClose = page.getByRole('link', { name: 'Закрыть' });
  await linkClose.click();
  await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).not.toBeVisible();
  await expect(page.getByRole('link', { name: 'Morty Smith' })).toBeVisible();
});

test('Поиск работает и результат поиска отображается', async ({ page }) => {
  await page.goto('/characters');

  const searchInput = page.getByRole('searchbox', { name: 'Поиск по имени' });
  await searchInput.fill('Morty');

  await expect(page).toHaveURL(/name=Morty/);
  await expect(page.getByRole('link', { name: 'Rick Sanchez' })).not.toBeVisible();
  await expect(page.getByRole('link', { name: 'Morty Smith' })).toBeVisible();
});

test('Несуществующая страница отображается через ошибку 404', async ({ page }) => {
  await page.goto('/unknown-page');
  await expect(page.getByRole('heading', { name: 'Страница не найдена' })).toBeVisible();

  const linkClose = page.getByRole('link', { name: 'Вернуться в каталог' });
  await linkClose.click();

  await expect(page.getByRole('heading', { name: 'Каталог персонажей' })).toBeVisible();
});
