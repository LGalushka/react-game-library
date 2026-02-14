import { memo } from 'react';
import Button from '../../Button/Button';
import type { SortField, SortOrder } from '../typesGameLibrary';

interface SortButtonConfig {
  field: SortField;
  label: string;
}
interface GameSortProps {
  fieldSort: SortField;
  onField: (sort: SortField) => void;
  orderSort: SortOrder;
  onOrder: (sort: SortOrder) => void;
  sortBtn: SortButtonConfig[];
}

export const GameSort = memo(
  ({ fieldSort, onField, orderSort, onOrder, sortBtn }: GameSortProps) => {
    return (
      <div
        style={{
          border: '1px solid gray',
          padding: '10px',
          marginTop: '10px',
        }}
      >
        <span>
          Сортировка:
          {sortBtn.map((btn) => (
            <Button
              key={btn.field}
              text={`${btn.label} ${
                fieldSort === btn.field ? (orderSort === 'asc' ? '↑' : '↓') : ''
              }`}
              onClick={() => {
                if (fieldSort === btn.field) {
                  onOrder(orderSort === 'asc' ? 'desc' : 'asc');
                } else {
                  onField(btn.field);
                  onOrder('desc');
                }
              }}
              style={{
                fontWeight: fieldSort === btn.field ? 'bold' : 'normal',
                cursor: 'pointer',
                marginLeft: '10px',
              }}
            />
          ))}
        </span>
      </div>
    );
  },
);

export default GameSort;
