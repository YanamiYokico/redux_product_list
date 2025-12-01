import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../../store/store';
import { fetchProduct } from '../../store/productsSlice';
import { fetchComments } from '../../store/commentsSlice';
import type { Comment } from '../../types/Comment';
import ProductModal from '../ProductsList/ProductModal/ProductModal';
import CommentForm from './CommentForm/CommentForm';
import CommentItem from './CommentItem/CommentItem';

const ProductView: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const dispatch = useDispatch<AppDispatch>();

  const { selectedProduct, loading, error } = useSelector(
    (state: RootState) => state.products
  );

  const comments: Comment[] = useSelector(
    (state: RootState) => state.comments.items
  );

  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);

  useEffect(() => {
    if (id) {
      dispatch(fetchProduct(id));
      dispatch(fetchComments(id));
    }
  }, [dispatch, id]);

  if (!id) {
    return <p>Invalid product id</p>;
  }

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Product not found</p>;
  }

  if (!selectedProduct) {
    return <p>Product not found</p>;
  }

  return (
    <div>
      <h1>{selectedProduct.name}</h1>

      <img
        src={selectedProduct.imageUrl || '.'}
        alt={selectedProduct.name}
        width={selectedProduct.size.width}
        height={selectedProduct.size.height}
      />

      <p>Count: {selectedProduct.count}</p>
      <p>Weight: {selectedProduct.weight}</p>

      <button onClick={() => setIsEditModalOpen(true)}>Edit Product</button>

      {isEditModalOpen && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setIsEditModalOpen(false)}
        />
      )}

      <h2>Comments</h2>
      <ul>
        {comments.map((c: Comment) => (
          <CommentItem key={c.id} comment={c} />
        ))}
      </ul>

      <CommentForm product={selectedProduct} />
    </div>
  );
};

export default ProductView;
