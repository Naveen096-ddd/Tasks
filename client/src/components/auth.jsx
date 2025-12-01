export const generateToken = () => {
  return Math.random().toString(36).substr(2, 16);
};

const initializeToken = () => {
  if (!localStorage.getItem('token')) {
    const token = generateToken();
    localStorage.setItem('token', token);
    console.log('Generated token:', token);
  }
};

export const getToken = () => localStorage.getItem('token');
export const removeToken = () => localStorage.removeItem('token');

export default initializeToken;
