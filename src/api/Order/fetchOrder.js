import { ORDER_URI } from '../constants';

export const fetchMyOrder$ = (token, page, limit) => {
  return ORDER_URI.get(`/userRecentOrders?page=${page}&limit=${limit}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });
};
