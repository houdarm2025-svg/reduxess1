const initialState = {
  products: [],
  filteredProducts: [],
  selectedCategory: 'all',
  maxPrice: 0
};

const productsReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'FETCH_PRODUCTS_SUCCESS':
      return { ...state, products: action.payload, filteredProducts: action.payload };
    case 'ADD_PRODUCT':
      const newProducts = [...state.products, action.payload];
      return { ...state, products: newProducts, filteredProducts: newProducts };
    case 'SET_CATEGORY':
      const byCategory = action.payload === 'all'
        ? state.products
        : state.products.filter(p => p.category === action.payload);
      const filtered = state.maxPrice > 0
        ? byCategory.filter(p => p.price <= state.maxPrice)
        : byCategory;
      return { ...state, selectedCategory: action.payload, filteredProducts: filtered };
    case 'SET_MAX_PRICE':
      const byPrice = action.payload === 0
        ? state.products
        : state.products.filter(p => p.price <= action.payload);
      const final = state.selectedCategory === 'all'
        ? byPrice
        : byPrice.filter(p => p.category === state.selectedCategory);
      return { ...state, maxPrice: action.payload, filteredProducts: final };
    default:
      return state;
  }
};

export default productsReducer;