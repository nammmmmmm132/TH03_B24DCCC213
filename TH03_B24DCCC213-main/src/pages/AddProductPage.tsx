import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { ProductForm } from '../components/ProductForm';
import { Product } from '../types/product';

export const AddProductPage: React.FC = () => {
  const { addProduct, state } = useProducts();
  const navigate = useNavigate();

  const handleAddProduct = (product: Omit<Product, 'id'>) => {
    const newId = Math.max(...state.products.map((p) => p.id), 0) + 1;
    
    addProduct(product);
    
    navigate(`/products/${newId}`);
  };

  return (
    <div style={styles.container}>
      <h1>Thêm Sản phẩm Mới</h1>
      <ProductForm 
        onSubmit={handleAddProduct}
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
