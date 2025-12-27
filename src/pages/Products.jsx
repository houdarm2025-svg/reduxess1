import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts, setCategory, setMaxPrice } from '../redux/actions/productActions';
import ProductCard from '../components/ProductCard';
import { useNavigate } from 'react-router-dom';

const Products = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { filteredProducts, selectedCategory, maxPrice } = useSelector(state => state.products);
  const [categories, setCategories] = useState(['all']);

  useEffect(() => {
    dispatch(fetchProducts()).then(products => {
      const cats = ['all', ...new Set(products.map(p => p.category))];
      setCategories(cats);
    });
  }, [dispatch]);

  return (
    <div>
      <h1 style={{textAlign: 'center'}}>Liste des produits</h1>
      <button className="button" onClick={() => navigate('/addproduct')} style={{margin: '20px'}}>
        Créer un produit
      </button>
      <p style={{fontSize: '1.2em'}}>Nombre total: {filteredProducts.length} produits</p>

      <div className="filter">
        <select value={selectedCategory} onChange={e => dispatch(setCategory(e.target.value))}>
          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
        <input
          type="number"
          placeholder="Prix maximum"
          value={maxPrice || ''}
          onChange={e => dispatch(setMaxPrice(Number(e.target.value)))}
        />
      </div>

      <div className="cards-container">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Products;