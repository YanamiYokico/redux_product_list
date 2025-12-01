import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../../store/store';
import { fetchProducts, setSortBy } from '../../store/productsSlice';
import ProductItem from './ProductItem/ProductItem';
import ProductModal from './ProductModal/ProductModal';
import ConfirmDeleteModal from './ConfirmDeleteModal/ConfirmDeleteModal';

const ProductList: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const products = useSelector((state: RootState) => state.products.items);
  const sortBy = useSelector((state: RootState) => state.products.sortBy);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [deleteProductId, setDeleteProductId] = useState<string | null>(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return a.count - b.count;
  });

  return (
    <div>
      <h1>Products List</h1>
      <button onClick={() => setIsAddModalOpen(true)}>Add Product</button>
      <select value={sortBy} onChange={e => dispatch(setSortBy(e.target.value as 'name' | 'count'))}>
        <option value="name">Sort by Name</option>
        <option value="count">Sort by Count</option>
      </select>

      <ul>
        {sortedProducts.map(p => (
          <ProductItem key={p.id} product={p} onDelete={() => setDeleteProductId(p.id)} />
        ))}
      </ul>

      {isAddModalOpen && <ProductModal onClose={() => setIsAddModalOpen(false)} />}
      {deleteProductId !== null && (
        <ConfirmDeleteModal productId={deleteProductId} onClose={() => setDeleteProductId(null)} />
      )}
    </div>
  );
};

export default ProductList;
