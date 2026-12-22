import axios from 'axios';
import { API_BASE_URL, API_TIMEOUT_MS } from '../config/env';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT_MS,
});

export default apiClient;
