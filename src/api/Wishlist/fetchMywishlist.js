import { PRODUCT_URI } from "../constants";

export const fetchmyWishList$ = (idToken) => {
    console.log('Fetch my wishlist Payload', idToken)
    return PRODUCT_URI.get('/mywishlist', {
        headers: {
            Authorization: `Bearer ${idToken}`,
            'Content-Type': 'application/json'
        }
    })
}