import { ADDRESS_URI } from "../constants";

export const updateAddress$ = (locationID) => {
    return ADDRESS_URI.put(`/${locationID}`, {
        headers: {
            'Content-Type': 'application/json'
        }
    })
}