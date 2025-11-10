import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Product, ProductAction, ProductState } from '../types/product';
import { productReducer } from './ProductReducer';

const initialProducts: Product[] = [
  {
    id: 1,
    ten: 'iPhone 15 Pro',
    danhMuc: 'Điện tử',
    gia: 25000000,
    soLuong: 10,
    moTa: 'Điện thoại thông minh cao cấp với chip A17 Pro',
  },
  {
    id: 2,
    ten: 'Áo Thun Nam',
    danhMuc: 'Quần áo',
    gia: 150000,
    soLuong: 50,
    moTa: 'Áo thun cotton 100% thoáng mát',
  },
  {
    id: 3,
    ten: 'Samsung Galaxy S24',
    danhMuc: 'Điện tử',
    gia: 22000000,
    soLuong: 15,
    moTa: 'Smartphone Android cao cấp',
  },
  {
    id: 4,
    ten: 'Quần Jeans',
    danhMuc: 'Quần áo',
    gia: 350000,
    soLuong: 30,
    moTa: 'Quần jeans co giãn thoải mái',
  },
  {
    id: 5,
    ten: 'Bánh mì sandwich',
    danhMuc: 'Đồ ăn',
    gia: 25000,
    soLuong: 100,
    moTa: 'Bánh mì thịt nguội và rau củ',
  },
  {
    id: 6,
    ten: 'Sách Lập trình React',
    danhMuc: 'Sách',
    gia: 180000,
    soLuong: 20,
    moTa: 'Hướng dẫn React từ cơ bản đến nâng cao',
  },
  {
    id: 7,
    ten: 'Laptop Dell XPS 13',
    danhMuc: 'Điện tử',
    gia: 35000000,
    soLuong: 8,
    moTa: 'Laptop cao cấp cho dân văn phòng',
  },
  {
    id: 8,
    ten: 'Áo Khoác Gió',
    danhMuc: 'Quần áo',
    gia: 280000,
    soLuong: 25,
    moTa: 'Áo khoác chống nước, chống gió',
  },
  {
    id: 9,
    ten: 'Cơm gà xối mỡ',
    danhMuc: 'Đồ ăn',
    gia: 45000,
    soLuong: 80,
    moTa: 'Cơm gà truyền thống Hà Nội',
  },
  {
    id: 10,
    ten: 'Sách TypeScript',
    danhMuc: 'Sách',
    gia: 220000,
    soLuong: 15,
    moTa: 'Lập trình TypeScript cho người mới bắt đầu',
  },
];

interface ProductContextType {
  state: ProductState;
  dispatch: React.Dispatch<ProductAction>;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: number) => void;
  getProductById: (id: number) => Product | undefined;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(productReducer, {
    products: initialProducts,
  });

  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...product,
      id: Math.max(...state.products.map((p) => p.id), 0) + 1,
    };
    dispatch({ type: 'ADD_PRODUCT', payload: newProduct });
  };

  const updateProduct = (product: Product) => {
    dispatch({ type: 'UPDATE_PRODUCT', payload: product });
  };

  const deleteProduct = (id: number) => {
    dispatch({ type: 'DELETE_PRODUCT', payload: id });
  };

  const getProductById = (id: number): Product | undefined => {
    return state.products.find((product) => product.id === id);
  };

  return (
    <ProductContext.Provider
      value={{ state, dispatch, addProduct, updateProduct, deleteProduct, getProductById }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = (): ProductContextType => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within ProductProvider');
  }
  return context;
};
