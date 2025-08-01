import { PRODUCT_URI } from "../constants";

export const removeWishList$ = () => {
    return PRODUCT_URI.post('/removefromwishlist', data, {
        headers: {
            'Content-Type': 'application/json'
        }
    })
}