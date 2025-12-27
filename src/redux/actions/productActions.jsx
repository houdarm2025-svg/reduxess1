import axios from 'axios';

export const fetchProducts = () => async dispatch => {
  try {
    const response = await axios.get('https://api.escuelajs.co/api/v1/products');
    const adapted = response.data.map(p => ({
      id: p.id,
      name: p.title,
      description: p.description,
      price: p.price,
      category: p.category.name,
      image: p.images[0] || 'https://via.placeholder.com/250'
    }));
    dispatch({ type: 'FETCH_PRODUCTS_SUCCESS', payload: adapted });
    return adapted;
  } catch (error) {
    console.error('Erreur fetch products:', error);
  }
};

export const addProduct = (product) => ({
  type: 'ADD_PRODUCT',
  payload: product
});

export const setCategory = (category) => ({
  type: 'SET_CATEGORY',
  payload: category
});

export const setMaxPrice = (price) => ({
  type: 'SET_MAX_PRICE',
  payload: price
});