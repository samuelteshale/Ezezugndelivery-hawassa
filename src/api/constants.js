import axios from 'axios';

const baseURL = 'https://api.ezezugndelivery.et/api';

export const AUTH_URI = axios.create({
  baseURL: `${baseURL}/user`,
});

export const PRODUCT_URI = axios.create({
  baseURL: `${baseURL}/products`,
});

export const CATEGORIES_URI = axios.create({
  baseURL: `${baseURL}/category`,
});

export const BRANDS_URI = axios.create({
  baseURL: `${baseURL}/brands`,
});

export const ADDRESS_URI = axios.create({
  baseURL: `${baseURL}/addresses`,
});

export const TRANSACTION_URI = axios.create({
  baseURL: `${baseURL}/transactions`,
});

export const SALES_URI = axios.create({
  baseURL: `${baseURL}/sales`,
});

export const BANNER_URI = axios.create({
  baseURL: `${baseURL}/banner`,
});

export const ORDER_URI = axios.create({
  baseURL: `${baseURL}/order`,
});

export const SPECIAL_ORDER = axios.create({
  baseURL: `${baseURL}/item`,
});

export const RESTAURANT_DETAIL_URI = axios.create({
  baseURL: `${baseURL}/item`,
});

export const RESTAURANT_URI = axios.create({
  baseURL: `${baseURL}/restaurant`,
});
