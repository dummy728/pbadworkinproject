import React, { useEffect, useState, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import apiClient from '../api/client';

interface RentItem {
  id: number;
  plateNumber?: string;
  vehicleName?: string;
  rentDate?: string;
  status: string;
}

export default function MyRentsScreen() {
  const [rents, setRents] = useState<RentItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  const fetchMyRents = async () => {
    try {
      // Sesuaikan endpoint dengan route transaksi/peminjaman pada backend Anda
      const response = await apiClient.get('/transactions');
      const dataList = Array.isArray(response.data) ? response.data : response.data.data;
      setRents(dataList || []);
    } catch (error) {
      console.log('Info fetch rents:', error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchMyRents();
  }, []);

  const onRefresh = useCallback(() => {
    setIsRefreshing(true);
    fetchMyRents();
  }, []);

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Daftar Rentalan Saya</Text>

      <FlatList
        data={rents}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>Belum ada riwayat penyewaan kendaraan.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View>
              <Text style={styles.vehicleTitle}>
                {item.vehicleName || `Transaksi #${item.id}`}
              </Text>
              <Text style={styles.dateText}>
                {item.plateNumber ? `Plat: ${item.plateNumber}` : `Tanggal: ${item.rentDate || '-'}`}
              </Text>
            </View>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>{item.status.toUpperCase()}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6', padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#111827', marginBottom: 14 },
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
  vehicleTitle: { fontSize: 16, fontWeight: 'bold', color: '#1F2937' },
  dateText: { fontSize: 13, color: '#6B7280', marginTop: 4 },
  statusBadge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: { color: '#92400E', fontSize: 12, fontWeight: 'bold' },
  emptyText: { textAlign: 'center', color: '#6B7280', marginTop: 40 },
});