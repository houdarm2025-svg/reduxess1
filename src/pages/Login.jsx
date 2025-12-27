import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../redux/actions/authActions';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = dispatch(login(username, password));
    if (success) {
      navigate('/');
    } else {
      setError('Login ou mot de passe invalide');
    }
  };

  return (
    <div className="form">
      <h2>Connexion</h2>
      <form onSubmit={handleSubmit}>
        <input className="input" type="text" placeholder="Nom utilisateur" value={username} onChange={e => setUsername(e.target.value)} required />
        <input className="input" type="password" placeholder="Mot de passe" value={password} onChange={e => setPassword(e.target.value)} required />
        <button className="button" type="submit">Se connecter</button>
      </form>
      {error && <p style={{color: 'red'}}>{error}</p>}
      <p style={{marginTop: '20px'}}>
        <Link to="/register">Si vous n'êtes pas inscrit, inscrivez-vous maintenant !!!</Link>
      </p>
    </div>
  );
};

export default Login;