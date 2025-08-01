import { RESTAURANT_DETAIL_URI, RESTAURANT_URI } from '../constants';

export const fetchAllRestaurantsDetail$ = (restaurantId: any) => {
  console.log('Fetch Category Paginate Payload data', restaurantId);
  return RESTAURANT_DETAIL_URI.get(`/menuItems/${restaurantId}`, {
    headers: {
      'Content-Type': 'application/json',
    },
  });
};
