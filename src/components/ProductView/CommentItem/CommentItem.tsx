import React from 'react';
import type { Comment } from '../../../types/Comment';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../../../store/store';
import { deleteComment } from '../../../store/commentsSlice';

interface Props {
  comment: Comment;
}

const CommentItem: React.FC<Props> = ({ comment }) => {
  const dispatch = useDispatch<AppDispatch>();

  const handleDelete = () => {
    dispatch(deleteComment(comment.id));
  };

  return (
    <li>
      <p>{comment.description}</p>
      <small>{comment.date}</small>
      <button onClick={handleDelete}>Delete</button>
    </li>
  );
};

export default CommentItem;
