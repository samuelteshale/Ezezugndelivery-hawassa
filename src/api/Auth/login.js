import { AUTH_URI } from '../constants';

export const login$ = (data) => {
  console.log('user login payload data', data);
  return AUTH_URI.post('/login', data, {
    headers: {
      'Content-Type': 'application/json',
    },
  });
};
