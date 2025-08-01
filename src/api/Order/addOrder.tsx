import { ORDER_URI } from '../constants';

export const addOrder$ = (data: any, token: string) => {
  console.log('Add Order Payload', data, token);
  return ORDER_URI.post('/create', data, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });
};
