import { PRODUCT_URI } from "../constants";

export const fetchProductPaginate$ = (page, per_page, search_key = '', categories = '', brands = '') => {
    console.log('Fetch Product Paginate Payload data', page, per_page, search_key, categories, brands);
    return PRODUCT_URI.get(`/paginate?page=${page}&limit=${per_page}&search_query=${search_key}&categories=${categories}&brands=${brands}`, {
        headers: {
            'Content-Type': 'application/json'
        }
    })
}