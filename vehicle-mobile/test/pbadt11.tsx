// File: src/screens/VehicleCatalogScreen.tsx
import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TextInput,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import axios from 'axios';

// Kontrak data yang sama dengan versi Web Dashboard
interface Vehicle {
  id: number;
  plate_number: string;
  brand: string;
  model: string;
  status: string;
  officer_note: string | null;
  created_at: string;
}

interface VehicleApiResponse {
  message: string;
  data: Vehicle[];
}

// Gunakan IP LAN komputer Anda (bukan localhost) agar terbaca di Expo Go
const API_URL = ' http:///172.22.118.23:3000/api/vehicles/all';

export default function VehicleCatalogScreen({ navigation }: any) {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Fungsi mengambil data dari REST API
const fetchVehicles = async () => {
  try {
    setErrorMsg(null);

    const response = await axios.get<VehicleApiResponse>(API_URL);

    setVehicles(response.data.data);

  } catch (error) {
    console.error('API Error:', error);

    setErrorMsg('Gagal terhubung ke server API. Periksa koneksi jaringan.');

  } finally {
    setIsLoading(false);
    setIsRefreshing(false);
  }
};

  // Memuat data pertama kali saat layar dibuka
  useEffect(() => {
    fetchVehicles();
  }, []);

  // Handler untuk fitur Pull-to-Refresh
  const onRefresh = useCallback(() => {
    setIsRefreshing(true);
    fetchVehicles();
  }, []);

  // Logika penyaringan (filtering) berdasarkan input pencarian
 const filteredVehicles = vehicles.filter(
  (item) =>
    item.plate_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.model.toLowerCase().includes(searchQuery.toLowerCase())
);

  // Tampilan saat proses loading awal berlangsung
  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loadingText}>Memuat data armada...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Kolom Pencarian */}
      <TextInput
        style={styles.searchInput}
        placeholder="Cari plat nomor atau merek kendaraan..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      {/* Menampilkan pesan error jika gagal terhubung ke API */}
      {errorMsg ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{errorMsg}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={fetchVehicles}>
            <Text style={styles.retryText}>Coba Lagi</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={filteredVehicles}
          keyExtractor={(item) => item.id.toString()}
          refreshControl={
            <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />
          }
          ListEmptyComponent={
            <Text style={styles.emptyText}>Data kendaraan tidak ditemukan.</Text>
          }
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate('Detail', { vehicle: item })}
            >
              <View>
                <Text style={styles.plateText}>{item.plate_number}</Text>
                <Text style={styles.modelText}>
                  {item.brand} {item.model}
                </Text>
              </View>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.status}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    padding: 16,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: '#4B5563',
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    marginBottom: 14,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
  },
  plateText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  modelText: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  badge: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    color: '#1D4ED8',
    fontSize: 12,
    fontWeight: 'bold',
  },
  errorBox: {
    backgroundColor: '#FEE2E2',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  errorText: {
    color: '#991B1B',
    textAlign: 'center',
    marginBottom: 10,
  },
  retryButton: {
    backgroundColor: '#DC2626',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  retryText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    color: '#6B7280',
    marginTop: 30,
  },
});