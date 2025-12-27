import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { register } from '../redux/actions/authActions';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [form, setForm] = useState({
    nom: '', prenom: '', username: '', email: '', password: '', confirm: ''
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      alert('Les mots de passe ne correspondent pas');
      return;
    }
    dispatch(register({
      nom: form.nom,
      prenom: form.prenom,
      username: form.username,
      email: form.email,
      password: form.password
    }));
    navigate('/login');
  };

  return (
    <div className="form">
      <h2>Inscription</h2>
      <form onSubmit={handleSubmit}>
        <input name="nom" className="input" placeholder="Nom" onChange={handleChange} required />
        <input name="prenom" className="input" placeholder="Prénom" onChange={handleChange} required />
        <input name="username" className="input" placeholder="Nom utilisateur" onChange={handleChange} required />
        <input name="email" type="email" className="input" placeholder="Email" onChange={handleChange} required />
        <input name="password" type="password" className="input" placeholder="Mot de passe" onChange={handleChange} required />
        <input name="confirm" type="password" className="input" placeholder="Confirmation" onChange={handleChange} required />
        <button className="button" type="submit">S'inscrire</button>
      </form>
    </div>
  );
};

export default Register;