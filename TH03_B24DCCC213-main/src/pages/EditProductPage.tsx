import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { ProductForm } from '../components/ProductForm';
import { Product } from '../types/product';

export const EditProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getProductById, updateProduct } = useProducts();
  const navigate = useNavigate();
  const product = getProductById(Number(id));

  if (!product) {
    return <div style={styles.container}>Không tìm thấy sản phẩm</div>;
  }

  const handleSubmit = (updatedProduct: Product | Omit<Product, 'id'>) => {
    updateProduct(updatedProduct as Product);
  };

  return (
    <div style={styles.container}>
      <h1>Chỉnh sửa Sản phẩm</h1>
      <ProductForm 
        product={product} 
        onSubmit={handleSubmit} 
        isEdit={true}
        redirectPath={`/products/${id}`}
      />
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
  },
};
