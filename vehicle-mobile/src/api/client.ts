import axios from 'axios';

// Jika memakai Expo Go di HP fisik, ganti dengan IPv4 komputer Anda (contoh: http://192.168.1.15:3000/api)
// Jika memakai Android Emulator (AVD), gunakan http://10.0.2.2:3000/api
const BASE_URL = 'http://172.22.118.23:3000/api';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 5000,
});

export default apiClient;