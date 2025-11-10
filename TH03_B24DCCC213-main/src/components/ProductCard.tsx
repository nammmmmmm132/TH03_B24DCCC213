import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
  onDelete: (id: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onDelete }) => {
  const navigate = useNavigate();

  const handleDelete = () => {
    if (window.confirm(`Bạn có chắc muốn xóa sản phẩm "${product.ten}"?`)) {
      onDelete(product.id);
    }
  };

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{product.ten}</h3>
      <p style={styles.category}>Danh mục: {product.danhMuc}</p>
      <p style={styles.price}>Giá: {product.gia.toLocaleString('vi-VN')} đ</p>
      <p style={styles.quantity}>Số lượng: {product.soLuong}</p>
      <div style={styles.buttonGroup}>
        <button
          onClick={() => navigate(`/products/${product.id}`)}
          style={{ ...styles.button, ...styles.viewButton }}
        >
          Xem chi tiết
        </button>
        <button
          onClick={() => navigate(`/edit/${product.id}`)}
          style={{ ...styles.button, ...styles.editButton }}
        >
          Chỉnh sửa
        </button>
        <button
          onClick={handleDelete}
          style={{ ...styles.button, ...styles.deleteButton }}
        >
          Xóa
        </button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '16px',
    marginBottom: '16px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  title: {
    margin: '0 0 8px 0',
    fontSize: '18px',
  },
  category: {
    color: '#666',
    margin: '4px 0',
  },
  price: {
    color: '#e53e3e',
    fontWeight: 'bold',
    margin: '4px 0',
  },
  quantity: {
    margin: '4px 0',
  },
  buttonGroup: {
    display: 'flex',
    gap: '8px',
    marginTop: '12px',
  },
  button: {
    padding: '8px 12px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  viewButton: {
    backgroundColor: '#3182ce',
    color: 'white',
  },
  editButton: {
    backgroundColor: '#38a169',
    color: 'white',
  },
  deleteButton: {
    backgroundColor: '#e53e3e',
    color: 'white',
  },
};
