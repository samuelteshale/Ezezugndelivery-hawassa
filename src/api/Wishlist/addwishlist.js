import { PRODUCT_URI } from "../constants";

export const addWishList$ = (data, idToken) => {
    console.log('Add wishlist Payload ', data, idToken)
    return PRODUCT_URI.post('/addwishlist', data, {
        headers: {
            // Authorization: `Bearer ${idToken}`,
            'Content-Type': 'application/json'
        }
    })
}