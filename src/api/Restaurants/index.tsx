import { RESTAURANT_URI } from '../constants';

export const fetchAllRestaurants$ = (type) => {
  console.log('Fetch Category Paginate Payload data', type);
  return RESTAURANT_URI.get(`/getRestaurants`, {
    headers: {
      'Content-Type': 'application/json',
    },
  });
};

// export const fetchRestaurantsByID$ = (restaurantId) => {
//   console.log('Fetch Category Paginate Payload data', restaurantId);
//   return RESTAURANT_URI.get(`/getRestaurants/${restaurantId}`, {
//     headers: {
//       'Content-Type': 'application/json',
//     },
//   });
// };
