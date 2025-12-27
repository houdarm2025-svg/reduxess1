const loggerMiddleware = store => next => action => {
  console.log('Action dispatchée:', action.type, action);

  const isAuth = store.getState().auth.isAuthenticated;
  const nonProtectedActions = ['LOGIN', 'REGISTER', 'FETCH_PRODUCTS_SUCCESS'];

  if (!isAuth && !nonProtectedActions.includes(action.type)) {
    console.log('Utilisateur non connecté → redirection vers login');
    window.location.href = '/login';
    return;
  }

  return next(action);
};

export default loggerMiddleware;