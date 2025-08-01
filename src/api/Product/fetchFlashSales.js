import { SALES_URI } from "../constants";

export const getFlashSalesPaginate$ = () => {
    return SALES_URI.get('/flashSales/paginate', {
        headers: {
            'Content-Type': 'application/json'
        }
    })
}