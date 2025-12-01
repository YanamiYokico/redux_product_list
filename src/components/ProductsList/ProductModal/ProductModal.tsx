import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../../../store/store';
import { addProduct, editProduct } from '../../../store/productsSlice';
import type { Product } from '../../../types/Product';


interface Props {
  product?: Product;
  onClose: () => void;
}

const ProductModal: React.FC<Props> = ({ product, onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [name, setName] = useState(product?.name || '');
  const [count, setCount] = useState(product?.count || 0);
  const [weight, setWeight] = useState(product?.weight || '');
  const [width, setWidth] = useState(product?.size.width || 0);
  const [height, setHeight] = useState(product?.size.height || 0);

  const handleSave = () => {
    if (!name || count <= 0) return;

    if (product) {
      dispatch(editProduct({
        id: product.id,
        data: { name, count, weight, size: { width, height } }
      }));
    } else {
      const id = name;
      dispatch(addProduct({
        id,
        name,
        count,
        weight,
        imageUrl: '',
        size: { width, height },
      }));
    }

    onClose();
  };

  return (
    <div className="modal">
      <h2>{product ? 'Edit Product' : 'Add Product'}</h2>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input type="number" placeholder="Count" value={count} onChange={e => setCount(Number(e.target.value))} />
      <input placeholder="Weight" value={weight} onChange={e => setWeight(e.target.value)} />
      <input type="number" placeholder="Width" value={width} onChange={e => setWidth(Number(e.target.value))} />
      <input type="number" placeholder="Height" value={height} onChange={e => setHeight(Number(e.target.value))} />
      <button onClick={handleSave}>Save</button>
      <button onClick={onClose}>Cancel</button>
    </div>
  );
};

export default ProductModal;
