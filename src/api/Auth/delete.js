import { AUTH_URI } from '../constants';

export const deleteAccount$ = (token, page, limit) => {
  return AUTH_URI.delete(`/delete`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });
};
