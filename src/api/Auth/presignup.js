import { AUTH_URI } from '../constants';

export const presignup$ = (data) => {
  console.log('presignup req payload', data);
  return AUTH_URI.post('/customer/selfsignup', data, {
    headers: {
      'Content-Type': 'application/json',
    },
  });
};

export const signup$ = (data) => {
  console.log('signup req payload', data);
  return AUTH_URI.post('/signup', data, {
    headers: {
      'Content-Type': 'application/json',
    },
  });
};
