import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getProductById } = useProducts();
  const navigate = useNavigate();
  const product = getProductById(Number(id));

  if (!product) {
    return <div style={styles.container}>Không tìm thấy sản phẩm</div>;
  }

  return (
    <div style={styles.container}>
      <button onClick={() => navigate('/')} style={styles.backButton}>
        ← Quay lại
      </button>
      <div style={styles.card}>
        <h1>{product.ten}</h1>
        <div style={styles.details}>
          <p>
            <strong>Danh mục:</strong> {product.danhMuc}
          </p>
          <p>
            <strong>Giá:</strong> {product.gia.toLocaleString('vi-VN')} đ
          </p>
          <p>
            <strong>Số lượng:</strong> {product.soLuong}
          </p>
          <p>
            <strong>Mô tả:</strong> {product.moTa}
          </p>
        </div>
        <button onClick={() => navigate(`/edit/${product.id}`)} style={styles.editButton}>
          Chỉnh sửa
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
  },
  backButton: {
    backgroundColor: '#3182ce',
    color: 'white',
    padding: '8px 16px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    marginBottom: '20px',
  },
  card: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '24px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  details: {
    marginTop: '20px',
    lineHeight: '1.8',
  },
  editButton: {
    backgroundColor: '#38a169',
    color: 'white',
    padding: '12px 24px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    marginTop: '20px',
  },
};
