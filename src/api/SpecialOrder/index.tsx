import { BANNER_URI, SPECIAL_ORDER } from '../constants';

export const fetchSpecialOrder$ = () => {
  return SPECIAL_ORDER.get('/special-offers', {
    headers: {
      'Content-Type': 'application/json',
    },
  });
};
