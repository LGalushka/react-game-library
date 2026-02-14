import Button from '../../Button/Button';
import {
  GENRES,
  PLATFORMS,
  type Game,
  type Genre,
  type Platform,
} from '../typesGameLibrary';

interface GameItemProps {
  game: Game;
  isEditing: boolean;

  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
  onEdit: (id: string) => void;
  onSave: () => void;
  onUpdate: <K extends keyof Game>(id: string, key: K, value: Game[K]) => void;
}

export const GameItem = ({
  game,
  isEditing,
  onDelete,
  onToggle,
  onEdit,
  onSave,
  onUpdate,
}: GameItemProps) => {
  return (
    <li
      key={game.id}
      style={{
        border: '1px solid gray',
        padding: '10px',
        marginBottom: '10px',
      }}
    >
      {isEditing ? (
        <>
          <input
            type="text"
            value={game.title}
            onChange={(e) => onUpdate(game.id, 'title', e.target.value)}
            style={{ marginRight: '10px', padding: '5px' }}
          />
          <select
            value={game.genre}
            onChange={(e) =>
              onUpdate(game.id, 'genre', e.target.value as Genre)
            }
            style={{ marginRight: '10px', padding: '5px' }}
          >
            {GENRES.map((genre) => (
              <option value={genre} key={genre}>
                {genre}
              </option>
            ))}
          </select>
          <select
            value={game.platform}
            onChange={(e) =>
              onUpdate(game.id, 'platform', e.target.value as Platform)
            }
            style={{ marginRight: '10px', padding: '5px' }}
          >
            {PLATFORMS.map((platform) => (
              <option value={platform} key={platform}>
                {platform}
              </option>
            ))}
          </select>
          <input
            type="number"
            value={game.rating}
            min="1"
            max="10"
            onChange={(e) =>
              onUpdate(game.id, 'rating', Number(e.target.value))
            }
            style={{
              marginRight: '10px',
              padding: '5px',
              width: '60px',
            }}
          />
          <label>
            <input
              type="checkbox"
              checked={game.completed}
              onChange={(e) => onUpdate(game.id, 'completed', e.target.checked)}
            />
            Пройдена
          </label>
          <Button text="Сохранить" onClick={() => onSave()} />
        </>
      ) : (
        <>
          <p>
            🎮 {game.title} 🎯 {game.genre} 💻 {game.platform}
          </p>
          <p>
            Рейтинг:
            {game.rating ? '⭐'.repeat(game.rating) : 'Нет оценки'}
            {game.rating}/10
            {game.completed ? '✅ Пройдена' : '❌ Не пройдена'}
          </p>
          <Button text="❌" onClick={() => onDelete(game.id)} />
          <Button
            text={game.completed ? '🔄 Не пройдена' : '✅ Пройдена'}
            onClick={() => onToggle(game.id)}
          />
          <Button text="✏️" onClick={() => onEdit(game.id)} />
        </>
      )}
    </li>
  );
};

export default GameItem;
