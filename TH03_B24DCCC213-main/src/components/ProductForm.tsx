import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Product, DanhMuc } from '../types/product';

interface ProductFormProps {
  product?: Product;
  onSubmit: (product: Omit<Product, 'id'> | Product) => void;
  isEdit?: boolean;
  redirectPath?: string; // Thêm prop để xác định đường dẫn redirect
}

interface FormErrors {
  ten?: string;
  gia?: string;
  soLuong?: string;
  danhMuc?: string;
}

export const ProductForm: React.FC<ProductFormProps> = ({ 
  product, 
  onSubmit, 
  isEdit = false,
  redirectPath = '/' // Mặc định về trang chủ
}) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    ten: product?.ten || '',
    danhMuc: product?.danhMuc || ('Điện tử' as DanhMuc),
    gia: product?.gia || 0,
    soLuong: product?.soLuong || 0,
    moTa: product?.moTa || '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const categories: DanhMuc[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.ten || formData.ten.trim().length < 3) {
      newErrors.ten = 'Tên sản phẩm phải có ít nhất 3 ký tự';
    }

    if (!formData.gia || formData.gia <= 0) {
      newErrors.gia = 'Giá phải là số dương';
    }

    if (!formData.soLuong || formData.soLuong <= 0 || !Number.isInteger(formData.soLuong)) {
      newErrors.soLuong = 'Số lượng phải là số nguyên dương';
    }

    if (!formData.danhMuc) {
      newErrors.danhMuc = 'Vui lòng chọn danh mục';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      if (isEdit && product) {
        onSubmit({ ...formData, id: product.id });
      } else {
        onSubmit(formData);
      }
      // Navigate đến đường dẫn được chỉ định
      navigate(redirectPath);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <div style={styles.formGroup}>
        <label style={styles.label}>Tên sản phẩm *</label>
        <input
          type="text"
          value={formData.ten}
          onChange={(e) => setFormData({ ...formData, ten: e.target.value })}
          style={styles.input}
        />
        {errors.ten && <span style={styles.error}>{errors.ten}</span>}
      </div>

      <div style={styles.formGroup}>
        <label style={styles.label}>Danh mục *</label>
        <select
          value={formData.danhMuc}
          onChange={(e) => setFormData({ ...formData, danhMuc: e.target.value as DanhMuc })}
          style={styles.select}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {errors.danhMuc && <span style={styles.error}>{errors.danhMuc}</span>}
      </div>

      <div style={styles.formGroup}>
        <label style={styles.label}>Giá (VNĐ) *</label>
        <input
          type="number"
          value={formData.gia}
          onChange={(e) => setFormData({ ...formData, gia: Number(e.target.value) })}
          style={styles.input}
          min="0"
        />
        {errors.gia && <span style={styles.error}>{errors.gia}</span>}
      </div>

      <div style={styles.formGroup}>
        <label style={styles.label}>Số lượng *</label>
        <input
          type="number"
          value={formData.soLuong}
          onChange={(e) => setFormData({ ...formData, soLuong: Number(e.target.value) })}
          style={styles.input}
          min="0"
          step="1"
        />
        {errors.soLuong && <span style={styles.error}>{errors.soLuong}</span>}
      </div>

      <div style={styles.formGroup}>
        <label style={styles.label}>Mô tả</label>
        <textarea
          value={formData.moTa}
          onChange={(e) => setFormData({ ...formData, moTa: e.target.value })}
          style={styles.textarea}
          rows={4}
        />
      </div>

      <div style={styles.buttonGroup}>
        <button type="submit" style={{ ...styles.button, ...styles.submitButton }}>
          {isEdit ? 'Cập nhật' : 'Thêm sản phẩm'}
        </button>
        <button
          type="button"
          onClick={() => navigate(-1)}
          style={{ ...styles.button, ...styles.cancelButton }}
        >
          Hủy
        </button>
      </div>
    </form>
  );
};

const styles = {
  form: {
    maxWidth: '600px',
    margin: '0 auto',
  },
  formGroup: {
    marginBottom: '16px',
  },
  label: {
    display: 'block',
    marginBottom: '4px',
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    padding: '8px',
    borderRadius: '4px',
    border: '1px solid #ddd',
    fontSize: '16px',
  },
  select: {
    width: '100%',
    padding: '8px',
    borderRadius: '4px',
    border: '1px solid #ddd',
    fontSize: '16px',
  },
  textarea: {
    width: '100%',
    padding: '8px',
    borderRadius: '4px',
    border: '1px solid #ddd',
    fontSize: '16px',
    resize: 'vertical' as const,
  },
  error: {
    color: 'red',
    fontSize: '14px',
    marginTop: '4px',
    display: 'block',
  },
  buttonGroup: {
    display: 'flex',
    gap: '8px',
    marginTop: '24px',
  },
  button: {
    padding: '12px 24px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
  },
  submitButton: {
    backgroundColor: '#3182ce',
    color: 'white',
  },
  cancelButton: {
    backgroundColor: '#718096',
    color: 'white',
  },
};
