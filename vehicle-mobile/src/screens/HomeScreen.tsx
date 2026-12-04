import React, { useEffect, useState, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import apiClient from '../api/client';
import { Vehicle } from '../types/vehicle';

export default function HomeScreen({ navigation }: any) {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fetchVehicles = async () => {
    try {
      setErrorMsg(null);
      const response = await apiClient.get('/vehicles/all');
      console.log(response.data.data)
      const listData = Array.isArray(response.data) ? response.data : response.data.data;
      setVehicles(listData);
    } catch (error: any) {
      setErrorMsg('Gagal mengambil data dari server API.');
      console.error('Fetch error:', error.message);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  // Handler saat pengguna menarik layar ke bawah
  const onRefresh = useCallback(() => {
    setIsRefreshing(true);
    fetchVehicles();
  }, []);

  // 1. Tampilan Loading Awal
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
      <Text style={styles.headerTitle}>Katalog Armada Kendaraan</Text>

      {errorMsg && <Text style={styles.errorText}>{errorMsg}</Text>}

      {/* 2. FlatList dengan Separator, Empty State, dan Pull-to-Refresh */}
      <FlatList
        data={vehicles}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Belum ada data kendaraan tersedia.</Text>
        }
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            colors={['#2563EB']}
          />
        }
        renderItem={({ item }) => (
           <TouchableOpacity
    style={styles.card}
    activeOpacity={0.75}
    onPress={() =>
      navigation.navigate('Detail', {
        vehicle: item,
        note: item.officer_note ?? '',
      })
    }
  >
    {/* Vehicle Image */}
    <Image
      source={{
        uri: `http://172.22.118.23:3000${item.image_path}`,
      }}
      style={styles.vehicleImage}
      resizeMode="contain"
    />

    {/* Vehicle Information */}
    <View style={styles.vehicleInfo}>
      <Text style={styles.plateText}>
        {item.plate_number}
      </Text>

      <Text style={styles.modelText}>
        {item.brand} {item.model}
      </Text>

      <View style={styles.badge}>
        <Text style={styles.badgeText}>
          {item.status}
        </Text>
      </View>
    </View>

    {/* Navigation Indicator */}
    <View style={styles.arrowContainer}>
      <Text style={styles.arrowText}>›</Text>
    </View>
  </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 18,
    letterSpacing: -0.5,
  },

  listContainer: {
    paddingBottom: 24,
  },

  separator: {
    height: 12,
  },

  // Vehicle Card
  card: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },

  // Image on the left
  vehicleImage: {
    width: 115,
    height: 80,
    borderRadius: 10,
    backgroundColor: '#F1F5F9',
    objectFit : 'cover'
  },

  // Information on the right
  vehicleInfo: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },

  plateText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 0.8,
    marginBottom: 5,
  },

  modelText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 10,
  },

  // Status Badge
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },

  badgeText: {
    color: '#1D4ED8',
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'capitalize',
  },

  // Arrow on the right
  arrowContainer: {
    paddingLeft: 6,
  },

  arrowText: {
    fontSize: 26,
    color: '#94A3B8',
    fontWeight: '300',
  },

  // Existing states
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },

  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: '#64748B',
  },

  errorText: {
    color: '#DC2626',
    backgroundColor: '#FEE2E2',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
    textAlign: 'center',
  },

  emptyText: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 40,
  },
});