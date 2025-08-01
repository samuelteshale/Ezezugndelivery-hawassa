import { BRANDS_URI } from "../constants";

export const fetchBrandPaginate$ = (page, per_page) => {
    console.log('Fetch Brand Paginate Payload data', page, per_page);
    return BRANDS_URI.get(`/paginate`, {
        headers: {
            'Content-Type': 'application/json'
        }
    })
}