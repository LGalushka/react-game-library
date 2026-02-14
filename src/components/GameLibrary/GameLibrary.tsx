import { useCallback, useReducer, useState } from 'react';
import GameForm from './GameForm/GameForm';
import GameStat from './GameStat/GameStat';
import GameFilters from './GameFilters/GameFilters';
import GameSort from './GameSort/GameSort';
import GameList from './GameList/GameList';

import type {
  Game,
  GenreFilter,
  CompletedFilter,
  SortField,
  SortOrder,
} from './typesGameLibrary';

import { useLocalStorage } from './hooks/useLocalStorage';
import { useProcessedGamesLibrary } from './hooks/useProcessedGamesLibrary';
import { useGameLibraryStats } from './hooks/useGameLibraryStats';
import { formReducer, initialFormState } from './GameForm/FormState';

const GAME_LIST: Game[] = [
  {
    id: 'h1',
    title: 'Ведьмак',
    genre: 'Экшен',
    platform: 'PC',
    rating: 9,
    completed: true,
    createdAt: '2025-12-04',
  },
  {
    id: 'h2',
    title: 'Cyberpunk 2077',
    genre: 'Экшен',
    platform: 'PC',
    rating: 7,
    completed: false,
    createdAt: '2024-05-21',
  },
  {
    id: 'h3',
    title: 'Три в ряд',
    genre: 'Логические',
    platform: 'PC',
    rating: 5,
    completed: false,
    createdAt: '2025-02-16',
  },
  {
    id: 'g3',
    title: 'Civilization VI',
    genre: 'Стратегия',
    platform: 'PC',
    rating: 8,
    completed: true,
    createdAt: '2023-12-10',
  },
];

// Описание кнопок для сортировки
const SORT_BUTTONS: { field: SortField; label: string }[] = [
  { field: 'title', label: 'Название' },
  { field: 'rating', label: 'Рейтинг' },
  { field: 'createdAt', label: 'Дата' },
];

const GameLibrary = () => {
  //Загрузка сохраненных данных
  const [games, setGames] = useLocalStorage<Game[]>('gameLibrary', GAME_LIST);

  //Редактирование
  const [editId, setEditId] = useState<string | null>(null);

  // Состояние формы

  const [formState, dispatch] = useReducer(formReducer, initialFormState);

  //Поиск и фильтрация
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterGenre, setFilterGenre] = useState<GenreFilter>('all');
  const [filterCompleted, setFilterCompleted] =
    useState<CompletedFilter>('all');

  //Сортировка
  const [sortField, setSortField] = useState<SortField>('createdAt');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  //Удаление игры
  const deleteGame = useCallback(
    (id: string) => {
      setGames((prev) => prev.filter((game) => game.id !== id));
    },
    [setGames],
  );

  //Добавить игру
  const addGame = useCallback(() => {
    if (formState.title.trim() === '') return;

    const newGame: Game = {
      id: Date.now().toString(),
      ...formState,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setGames((prev) => [...prev, newGame]);
    dispatch({ type: 'RESET' });
  }, [setGames, formState]);

  // Сохранение игры
  const handleSave = useCallback(() => {
    setEditId(null);
  }, []);
  //Обновление игры
  const updateGame = useCallback(
    <K extends keyof Game>(id: string, key: K, value: Game[K]) => {
      setGames((prev) =>
        prev.map((item) => (item.id === id ? { ...item, [key]: value } : item)),
      );
    },
    [setGames],
  );

  // Переключение статуса
  const toggleCompleted = useCallback(
    (id: string) => {
      setGames((prev) =>
        prev.map((game) =>
          game.id === id ? { ...game, completed: !game.completed } : game,
        ),
      );
    },
    [setGames],
  );

  //helper
  const setField = <K extends keyof typeof formState>(
    field: K,
    value: (typeof formState)[K],
  ) => {
    dispatch({ type: 'SET_FIELD', field, value });
  };

  //Поиск и фильтрация
  const processedGames = useProcessedGamesLibrary(
    games,
    searchQuery,
    filterGenre,
    filterCompleted,
    sortField,
    sortOrder,
  );

  //Статистика
  const stats = useGameLibraryStats(games);

  return (
    <div>
      <h1>Моя библиотека игр</h1>

      <GameForm
        newTitle={formState.title}
        newGenre={formState.genre}
        newPlatform={formState.platform}
        newRating={formState.rating}
        newCompleted={formState.completed}
        onTitleChange={(value) => setField('title', value)}
        onGenreChange={(value) => setField('genre', value)}
        onPlatformChange={(value) => setField('platform', value)}
        onRatingChange={(value) => setField('rating', value)}
        onCompletedChange={(value) => setField('completed', value)}
        onAdd={addGame}
      />
      <GameFilters
        search={searchQuery}
        onSearchChange={setSearchQuery}
        filterGenre={filterGenre}
        onGenreFilterChange={setFilterGenre}
        filterCompleted={filterCompleted}
        onCompletedFilterChange={setFilterCompleted}
      />

      <GameSort
        fieldSort={sortField}
        onField={setSortField}
        orderSort={sortOrder}
        onOrder={setSortOrder}
        sortBtn={SORT_BUTTONS}
      />

      <GameList
        games={processedGames}
        editId={editId}
        onDelete={deleteGame}
        onToggle={toggleCompleted}
        onSave={handleSave}
        onUpdate={updateGame}
        onEdit={setEditId}
      />

      <GameStat
        total={stats.totalGame}
        completed={stats.completedGames}
        average={stats.averageRating}
        popular={stats.mostPopularGenre}
      />

      {processedGames.length === 0 && <p>📭 Библиотека пуста</p>}
    </div>
  );
};

export default GameLibrary;
