import { useMemo } from 'react';
import type { Game, Genre } from '../typesGameLibrary';

export const useGameLibraryStats = (games: Game[]) => {
  const stats = useMemo(() => {
    const totalGame = games.length;

    const completedGames = games.filter((game) => game.completed).length;

    const averageRating =
      games.length > 0
        ? (
            games.reduce((acc, item) => acc + item.rating, 0) / totalGame
          ).toFixed(1)
        : '0';

    const mostPopularGenre = (() => {
      const counts = games.reduce(
        (acc, item) => {
          acc[item.genre] = (acc[item.genre] || 0) + 1;
          return acc;
        },
        {} as Record<Genre, number>,
      );
      const popular = (Object.keys(counts) as Genre[]).sort(
        (a, b) => counts[b] - counts[a],
      )[0];
      return popular || 'Нет игр';
    })();

    return { totalGame, completedGames, averageRating, mostPopularGenre };
  }, [games]);
  return stats;
};
