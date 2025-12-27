import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/actions/cartActions';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="card">
      <img src={product.image || 'https://via.placeholder.com/250'} alt={product.name} />
      <div className="card-content">
        <h3>{product.name}</h3>
        <p>Catégorie: {product.category}</p>
        <p>Prix: {product.price} €</p>
        <button className="button" onClick={() => dispatch(addToCart(product))}>
          Ajouter au panier
        </button>
        <button className="button" style={{marginTop: '8px'}} onClick={() => navigate(`/products/${product.id}`)}>
          Détail
        </button>
      </div>
    </div>
  );
};

export default ProductCard;