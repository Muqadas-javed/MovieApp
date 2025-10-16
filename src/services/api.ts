import axios from 'axios';
import { BASE_URL, API_KEY } from '../constants/urls';

export const api = axios.create({
    baseURL: BASE_URL,
    params: {
        api_key: API_KEY,
    },
});
