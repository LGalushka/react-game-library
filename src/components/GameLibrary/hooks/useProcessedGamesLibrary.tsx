import { useMemo } from 'react';
import type {
  CompletedFilter,
  Game,
  GenreFilter,
  SortField,
} from '../typesGameLibrary';
import type { OrderSort } from '../NewFiles/types';

export const useProcessedGamesLibrary = (
  games: Game[],
  searchQuery: string,
  filterGenre: GenreFilter,
  filterCompleted: CompletedFilter,
  sortField: SortField,
  sortOrder: OrderSort,
) => {
  // Оборачиваем все в UseMemo()б чтобы не регать процессор зря
  const processedGames = useMemo(() => {
    // Сначала фильтруем
    const filteredGames = games.filter((game) => {
      const matchesSearch = game.title
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());

      const matchesGenre = filterGenre === 'all' || game.genre === filterGenre;

      let matchesCompleted: boolean;
      switch (filterCompleted) {
        case 'completed':
          matchesCompleted = game.completed;
          break;
        case 'not-completed':
          matchesCompleted = !game.completed;
          break;
        case 'all':
        default:
          matchesCompleted = true;
      }

      return matchesSearch && matchesGenre && matchesCompleted;
    });

    // Теперь сортируем отфильтрованное
    return [...filteredGames].sort((a, b) => {
      const compareMap: Record<SortField, number> = {
        title: a.title.localeCompare(b.title),
        rating: a.rating - b.rating,
        createdAt: a.createdAt.localeCompare(b.createdAt),
      };
      const result = compareMap[sortField];
      return sortOrder === 'asc' ? result : -result;
    });
  }, [games, searchQuery, filterGenre, filterCompleted, sortField, sortOrder]);

  return processedGames;
};
