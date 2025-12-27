const initialState = { items: [] };

const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existing = state.items.find(i => i.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map(i => i.id === action.payload.id ? {...i, quantity: i.quantity + 1} : i)
        };
      }
      return { ...state, items: [...state.items, {...action.payload, quantity: 1}] };
    default:
      return state;
  }
};

export default cartReducer;