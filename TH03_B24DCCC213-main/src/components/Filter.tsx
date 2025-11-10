import React from 'react';
import { DanhMuc } from '../types/product';

interface FilterProps {
  category: DanhMuc | 'Tất cả';
  minPrice: number;
  maxPrice: number;
  onCategoryChange: (value: DanhMuc | 'Tất cả') => void;
  onMinPriceChange: (value: number) => void;
  onMaxPriceChange: (value: number) => void;
}

export const Filter: React.FC<FilterProps> = ({
  category,
  minPrice,
  maxPrice,
  onCategoryChange,
  onMinPriceChange,
  onMaxPriceChange,
}) => {
  const categories: Array<DanhMuc | 'Tất cả'> = [
    'Tất cả',
    'Điện tử',
    'Quần áo',
    'Đồ ăn',
    'Sách',
    'Khác',
  ];

  return (
    <div style={styles.container}>
      <div style={styles.filterGroup}>
        <label style={styles.label}>Danh mục:</label>
        <select
          value={category}
          onChange={(e) => onCategoryChange(e.target.value as DanhMuc | 'Tất cả')}
          style={styles.select}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>
      <div style={styles.filterGroup}>
        <label style={styles.label}>Giá tối thiểu:</label>
        <input
          type="number"
          value={minPrice}
          onChange={(e) => onMinPriceChange(Number(e.target.value))}
          style={styles.input}
          min="0"
        />
      </div>
      <div style={styles.filterGroup}>
        <label style={styles.label}>Giá tối đa:</label>
        <input
          type="number"
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(Number(e.target.value))}
          style={styles.input}
          min="0"
        />
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    gap: '16px',
    marginBottom: '16px',
    flexWrap: 'wrap' as const,
  },
  filterGroup: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '4px',
  },
  label: {
    fontSize: '14px',
    fontWeight: 'bold',
  },
  select: {
    padding: '8px',
    borderRadius: '4px',
    border: '1px solid #ddd',
  },
  input: {
    padding: '8px',
    borderRadius: '4px',
    border: '1px solid #ddd',
    width: '150px',
  },
};
