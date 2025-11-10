import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { ProductList } from '../components/ProductList';
import { SearchBar } from '../components/SearchBar';
import { Filter } from '../components/Filter';
import { Pagination } from '../components/Pagination';
import { DanhMuc } from '../types/product';

export const HomePage: React.FC = () => {
  const { state, deleteProduct } = useProducts();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState<DanhMuc | 'Tất cả'>('Tất cả');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(100000000);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, category, minPrice, maxPrice]);

  const filteredProducts = useMemo(() => {
    return state.products.filter((product) => {
      const matchesSearch = product.ten.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = category === 'Tất cả' || product.danhMuc === category;
      const matchesPrice = product.gia >= minPrice && product.gia <= maxPrice;
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [state.products, searchTerm, category, minPrice, maxPrice]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div style={styles.container}>
      <h1>Quản lý Sản phẩm</h1>
      <button onClick={() => navigate('/add')} style={styles.addButton}>
        + Thêm sản phẩm mới
      </button>
      
      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      
      <Filter
        category={category}
        minPrice={minPrice}
        maxPrice={maxPrice}
        onCategoryChange={setCategory}
        onMinPriceChange={setMinPrice}
        onMaxPriceChange={setMaxPrice}
      />
      
      <ProductList products={paginatedProducts} onDelete={deleteProduct} />
      
      {filteredProducts.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredProducts.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
  },
  addButton: {
    backgroundColor: '#38a169',
    color: 'white',
    padding: '12px 24px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
    marginBottom: '20px',
  },
};
