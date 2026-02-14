import { memo } from 'react';
import GameItem from '../GameItem/GameItem';
import type { Game } from '../typesGameLibrary';

interface GameListProps {
  games: Game[];
  editId: string | null;

  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
  onEdit: (id: string) => void;
  onSave: () => void;
  onUpdate: <K extends keyof Game>(id: string, key: K, value: Game[K]) => void;
}

export const GameList = memo(
  ({ games, editId, ...handlers }: GameListProps) => {
    return (
      <ul style={{ listStyleType: 'none', padding: '0' }}>
        {games.map((game) => (
          <GameItem
            key={game.id}
            game={game}
            isEditing={editId === game.id}
            {...handlers}
          />
        ))}
      </ul>
    );
  },
);

export default GameList;
