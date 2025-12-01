import React from 'react';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../../../store/store';
import { removeProduct } from '../../../store/productsSlice';

interface Props {
  productId: string;
  onClose: () => void;
}

const ConfirmDeleteModal: React.FC<Props> = ({ productId, onClose }) => {
  const dispatch = useDispatch<AppDispatch>();

  const handleDelete = () => {
    dispatch(removeProduct(productId));
    onClose();
  };

  return (
    <div className="modal">
      <p>Are you sure you want to delete this product?</p>
      <button onClick={handleDelete}>Yes</button>
      <button onClick={onClose}>No</button>
    </div>
  );
};

export default ConfirmDeleteModal;
