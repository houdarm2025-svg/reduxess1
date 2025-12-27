import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../redux/actions/productActions';

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const products = useSelector(state => state.products.products);
  const product = products.find(p => p.id === Number(id));

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  if (!product) return <h2>Produit non trouvé</h2>;

  return (
    <div style={{maxWidth: '600px', margin: '50px auto', textAlign: 'center'}}>
      <h1>{product.name}</h1>
      <img src={product.image || 'https://via.placeholder.com/400'} alt={product.name} style={{maxWidth: '100%', borderRadius: '8px'}} />
      <p style={{margin: '20px 0', fontSize: '1.1em'}}>{product.description || 'Pas de description disponible.'}</p>
      <p><strong>Prix:</strong> {product.price} €</p>
      <p><strong>Catégorie:</strong> {product.category}</p>
    </div>
  );
};

export default ProductDetail;