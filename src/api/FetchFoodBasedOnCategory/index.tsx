import { BANNER_URI, SPECIAL_ORDER } from '../constants';

export const fetchFoodByID$ = (categoryID: string) => {
  console.log('Fetch Category Paginate Payload data', categoryID);
  return SPECIAL_ORDER.get(`/categories/${categoryID}`, {
    headers: {
      'Content-Type': 'application/json',
    },
  });
};
