import React from 'react';
import type { Product } from '../../../types/Product';
import { Link } from 'react-router-dom';

interface Props {
  product: Product;
  onDelete: () => void;
}

const ProductItem: React.FC<Props> = ({ product, onDelete }) => {
  return (
    <li>
      <Link to={`/product/${product.id}`}>{product.name}</Link> - {product.count} items
      <button onClick={onDelete}>Delete</button>
    </li>
  );
};

export default ProductItem;
