import { memo } from 'react';
import Button from '../../Button/Button';
import {
  PLATFORMS,
  type Genre,
  type Platform,
  GENRES,
} from '../typesGameLibrary';

interface GameFormProps {
  newTitle: string;
  newGenre: Genre;
  newPlatform: Platform;
  newRating: number;
  newCompleted: boolean;

  onTitleChange: (value: string) => void;
  onGenreChange: (value: Genre) => void;
  onPlatformChange: (value: Platform) => void;
  onRatingChange: (value: number) => void;
  onCompletedChange: (value: boolean) => void;

  onAdd: () => void;
}

export const GameForm = memo(
  ({
    newTitle,
    newGenre,
    newPlatform,
    newRating,
    newCompleted,
    onTitleChange,
    onGenreChange,
    onPlatformChange,
    onRatingChange,
    onCompletedChange,
    onAdd,
  }: GameFormProps) => {
    return (
      <div>
        <div
          style={{
            border: '1px solid gray',
            padding: '10px',
            marginBottom: '10px',
          }}
        >
          <h2 style={{ textAlign: 'center' }}>Добавить игру</h2>
          <p>
            Название:
            <input
              type="text"
              value={newTitle}
              placeholder="название игры..."
              onChange={(e) => onTitleChange(e.target.value)}
              style={{ marginLeft: '10px', padding: '5px' }}
            />
            <span style={{ marginLeft: '10px' }}>
              Жанр:
              <select
                value={newGenre}
                onChange={(e) => onGenreChange(e.target.value as Genre)}
                style={{ marginLeft: '10px', padding: '5px' }}
              >
                {GENRES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </span>
          </p>
          <p>
            Платформа:
            <select
              value={newPlatform}
              onChange={(e) => onPlatformChange(e.target.value as Platform)}
              style={{ marginLeft: '10px', padding: '5px' }}
            >
              {PLATFORMS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <span style={{ marginLeft: '10px' }}>
              Рейтинг:
              <input
                type="number"
                value={newRating}
                min="1"
                max="10"
                onChange={(e) => onRatingChange(Number(e.target.value))}
                style={{ marginLeft: '10px', padding: '5px' }}
              />
            </span>
          </p>
          <p>
            <label>
              <input
                type="checkbox"
                checked={newCompleted}
                onChange={(e) => onCompletedChange(e.target.checked)}
                style={{
                  width: '20px',
                  height: '20px',
                  cursor: 'pointer',
                  verticalAlign: 'middle',
                }}
              />
              Пройдена
            </label>
            <span style={{ marginLeft: '10px' }}>
              <Button
                text="Добавить"
                onClick={onAdd}
                disabled={newTitle.trim() === ''}
              />
            </span>
          </p>
        </div>
      </div>
    );
  },
);

export default GameForm;
