export const register = (user) => ({
  type: 'REGISTER',
  payload: user
});

export const login = (username, password) => (dispatch, getState) => {
  const users = getState().auth.users;
  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    dispatch({ type: 'LOGIN', payload: user });
    return true;
  }
  return false;
};

export const logout = () => ({ type: 'LOGOUT' });