
export interface Game {
  id: string;
  title: string;
  genre: Genre;
  platform: Platform;
  rating: number;
  completed: boolean;
  createdAt: string;
}

export const GENRES = [
  'Экшен',
  'Стратегия',
  'RPG',
  'Гонки',
  'Приключения',
  'Симулятор',
  'Логические',
] as const;

export const PLATFORMS = ['PC', 'PS5', 'Xbox', 'Switch'] as const;

export type Genre = (typeof GENRES)[number];
export type Platform = (typeof PLATFORMS)[number];

export type GenreFilter = 'all' | Genre;
export type CompletedFilter = 'all' | 'completed' | 'not-completed';

export type SortField = 'title' | 'rating' | 'createdAt';
export type SortOrder = 'asc' | 'desc';