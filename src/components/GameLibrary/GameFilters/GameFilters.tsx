import Button from '../../Button/Button';
import { memo } from 'react';
import {
  GENRES,
  type CompletedFilter,
  type GenreFilter,
} from '../typesGameLibrary';

interface GameFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;

  filterGenre: GenreFilter;
  onGenreFilterChange: (filter: GenreFilter) => void;

  filterCompleted: CompletedFilter;
  onCompletedFilterChange: (filter: CompletedFilter) => void;
}

export const GameFilters = memo(
  ({
    search,
    onSearchChange,
    filterGenre,
    onGenreFilterChange,
    filterCompleted,
    onCompletedFilterChange,
  }: GameFiltersProps) => {
    return (
      <div
        style={{
          border: '1px solid gray',
          padding: '10px',
        }}
      >
        <span>
          Поиск:
          <input
            type="text"
            value={search}
            placeholder="поиск по названию..."
            onChange={(e) => onSearchChange(e.target.value)}
            style={{ marginLeft: '10px', padding: '5px' }}
          />
        </span>
        <p>
          <Button
            text="Все"
            onClick={() => onGenreFilterChange('all')}
            style={{ fontWeight: filterGenre === 'all' ? 'bold' : 'normal' }}
          />
          {GENRES.map((genre) => (
            <Button
              key={genre}
              text={genre}
              onClick={() => onGenreFilterChange(genre)}
              style={{
                marginBottom: '5px',
                fontWeight: filterGenre === genre ? 'bold' : 'normal',
              }}
            />
          ))}
        </p>
        <p>
          <Button
            text="Все"
            onClick={() => onCompletedFilterChange('all')}
            style={{
              fontWeight: filterCompleted === 'all' ? 'bold' : 'normal',
            }}
          />
          <Button
            text="Пройденные"
            onClick={() => onCompletedFilterChange('completed')}
            style={{
              fontWeight: filterCompleted === 'completed' ? 'bold' : 'normal',
            }}
          />
          <Button
            text="Не пройденные"
            onClick={() => onCompletedFilterChange('not-completed')}
            style={{
              fontWeight:
                filterCompleted === 'not-completed' ? 'bold' : 'normal',
            }}
          />
        </p>
      </div>
    );
  },
);

export default GameFilters;
