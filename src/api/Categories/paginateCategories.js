import { CATEGORIES_URI } from '../constants';

export const fetchCategoryPaginate$ = (type) => {
  console.log('Fetch Category Paginate Payload data', type);
  return CATEGORIES_URI.get(`/getCategories`, {
    headers: {
      'Content-Type': 'application/json',
    },
  });
};
