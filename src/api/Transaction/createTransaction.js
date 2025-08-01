import { TRANSACTION_URI } from "../constants";

export const createTransaction$ = (data) => {
    console.log('Create Transaction Payload', data);
    return TRANSACTION_URI.post('/create', data, {
        headers: {
            'Content-Type': 'application/json'
        }
    })
}