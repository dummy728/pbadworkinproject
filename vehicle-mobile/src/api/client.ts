import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Sesuaikan dengan IPv4 komputer Windows Anda (atau 10.0.2.2 untuk Android Emulator)
const BASE_URL = 'http://192.168.12.157:3000/api';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Menyisipkan token JWT secara otomatis sebelum request dikirim ke server
apiClient.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('userToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default apiClient;