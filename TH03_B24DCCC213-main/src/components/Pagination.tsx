import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
}) => {
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div style={styles.container}>
      <p style={styles.info}>
        Hiển thị {startItem}-{endItem} của {totalItems} sản phẩm (Trang {currentPage}/{totalPages})
      </p>
      <div style={styles.buttonGroup}>
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          style={{
            ...styles.button,
            ...(currentPage === 1 ? styles.buttonDisabled : {}),
          }}
        >
          Previous
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            style={{
              ...styles.button,
              ...(page === currentPage ? styles.buttonActive : {}),
            }}
          >
            {page}
          </button>
        ))}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          style={{
            ...styles.button,
            ...(currentPage === totalPages ? styles.buttonDisabled : {}),
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    marginTop: '24px',
    textAlign: 'center' as const,
  },
  info: {
    marginBottom: '12px',
    color: '#666',
  },
  buttonGroup: {
    display: 'flex',
    justifyContent: 'center',
    gap: '8px',
  },
  button: {
    padding: '8px 16px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    backgroundColor: 'white',
    cursor: 'pointer',
  },
  buttonActive: {
    backgroundColor: '#3182ce',
    color: 'white',
    border: '1px solid #3182ce',
  },
  buttonDisabled: {
    cursor: 'not-allowed',
    opacity: 0.5,
  },
};
