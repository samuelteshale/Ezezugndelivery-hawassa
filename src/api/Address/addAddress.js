import { ADDRESS_URI } from "../constants";

export const addAddress$ = (data) => {
    return ADDRESS_URI.post('/create', data, {
        headers: {
            'Content-Type': 'application/json'
        }
    })
}