import type { Genre } from '../typesGameLibrary';
import React from 'react';

interface GameStatProps {
  total: number;
  completed: number;
  average: string;
  popular: Genre | null;
}

const GameStat = ({ total, completed, average, popular }: GameStatProps) => {
  return (
    <div
      style={{
        marginTop: '30px',
        padding: '10px',
        borderRadius: '12px',
        border: '1px solid #ddd',
        background: '#1f1f1f',
        boxShadow: '0 0 10px rgba(0,0,0,0.3)',
      }}
    >
      <h3>📊 Статистика</h3>
      <p>📦 Всего: {total}</p>
      <p>✅ Пройдено: {completed}</p>
      <p>⭐ Средний: {average}</p>
      <p>🎯 Популярный: {popular ?? 'Нет игр'}</p>
    </div>
  );
};

export default React.memo(GameStat);
