import React from 'react';
import { useSelector } from 'react-redux';

const Cart = () => {
  const items = useSelector(state => state.cart.items);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{maxWidth: '800px', margin: '50px auto'}}>
      <h1>Panier</h1>
      {items.length === 0 ? (
        <p>Votre panier est vide</p>
      ) : (
        <>
          {items.map(item => (
            <div key={item.id} style={{border: '1px solid #ddd', padding: '15px', margin: '10px 0', borderRadius: '8px', display: 'flex', alignItems: 'center'}}>
              <img src={item.image || 'https://via.placeholder.com/100'} alt={item.name} style={{width: '100px', marginRight: '20px'}} />
              <div style={{flex: 1}}>
                <h3>{item.name}</h3>
                <p>Quantité: {item.quantity}</p>
                <p>Prix unitaire: {item.price} €</p>
              </div>
              <p style={{fontWeight: 'bold'}}>{item.price * item.quantity} €</p>
            </div>
          ))}
          <div className="total">
            Total: {total.toFixed(2)} €
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;