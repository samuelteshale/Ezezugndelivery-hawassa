import { ADDRESS_URI } from "../constants";

export const getAddress$ = (data) => {
    console.log('fetch address payload', data);
    return ADDRESS_URI.get('/fetchAll', {
        headers: {
            'Content-Type': 'application/json'
        }
    })
}