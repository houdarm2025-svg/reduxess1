import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/actions/authActions';

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="navbar">
      <div className="navbar-left" onClick={() => navigate('/')}>
        E-Shop OFPPT
      </div>
      <div className="navbar-right">
        <div onClick={() => navigate('/about')}>À propos</div>
        <div onClick={() => navigate('/products')}>Produits</div>
        <div onClick={() => navigate('/cart')}>Panier ({totalItems})</div>
        <div onClick={handleLogout}>Déconnexion</div>
      </div>
    </div>
  );
};

export default Navbar;