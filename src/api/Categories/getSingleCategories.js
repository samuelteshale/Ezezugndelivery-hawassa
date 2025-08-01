import { CATEGORIES_URI } from "../constants";

export const fetchSingleCategory$ = (id) => {
    console.log('Fetch Single Category Paginate Payload data', id);
    return CATEGORIES_URI.get(`/fetch/${id}`, {
        headers: {
            'Content-Type': 'application/json'
        }
    });
};
