import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addProduct } from '../redux/actions/productActions';
import { useNavigate } from 'react-router-dom';

const AddProduct = () => {
  const [form, setForm] = useState({
    name: '', description: '', price: '', category: '', image: ''
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProduct = {
      ...form,
      price: Number(form.price),
      id: Date.now() // ID temporaire
    };
    dispatch(addProduct(newProduct));
    navigate('/products');
  };

  return (
    <div className="form">
      <h2>Ajouter un produit</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" className="input" placeholder="Nom du produit" onChange={handleChange} required />
        <input name="description" className="input" placeholder="Description" onChange={handleChange} />
        <input name="price" type="number" className="input" placeholder="Prix" onChange={handleChange} required />
        <input name="category" className="input" placeholder="Catégorie" onChange={handleChange} required />
        <input name="image" className="input" placeholder="URL de l'image (optionnel)" onChange={handleChange} />
        <button className="button" type="submit">Ajouter</button>
        <button type="button" className="button" style={{marginLeft: '10px', background: '#6c757d'}} onClick={() => navigate('/products')}>
          Retour
        </button>
      </form>
    </div>
  );
};

export default AddProduct;