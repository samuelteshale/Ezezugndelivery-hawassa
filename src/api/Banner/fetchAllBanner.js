import { BANNER_URI } from '../constants';

export const fetchAllBanner$ = () => {
  return BANNER_URI.get('/banners', {
    headers: {
      'Content-Type': 'application/json',
    },
  });
};
