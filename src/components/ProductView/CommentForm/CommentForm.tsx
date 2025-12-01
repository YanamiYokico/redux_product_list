import React, { useState } from 'react';
import type { Product } from '../../../types/Product';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../../../store/store';
import { createComment } from '../../../store/commentsSlice';
import type { Comment } from '../../../types/Comment';

interface Props {
  product: Product;
}

const CommentForm: React.FC<Props> = ({ product }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [newComment, setNewComment] = useState<string>('');

  const handleAdd = () => {
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: Date.now().toString(),
      productId: product.id,
      description: newComment,
      date: new Date().toLocaleString(),
    };

    dispatch(createComment(comment));
    setNewComment('');
  };

  return (
    <div>
      <input
        type="text"
        value={newComment}
        onChange={(e) => setNewComment(e.target.value)}
        placeholder="Add a comment"
      />
      <button onClick={handleAdd}>Add Comment</button>
    </div>
  );
};

export default CommentForm;