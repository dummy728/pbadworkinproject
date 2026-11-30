import { useState } from "react";
import { FlatList, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View, TouchableHighlight } from "react-native";

export default function HomeScreen({ navigation }: any) {
  const [catatanPetugas, setCatatanPetugas] = useState<string>('')

  const vehicleData = [
    {
      id_car : '23ewf3f',
      plateNumber: 'BK 1334 AD',
      brand: 'Mclaren',
      model: 'Artura',
      status: 'Tersedia',
    },
    {
      id_car : 'cxddfdf',
      plateNumber: 'BK 1234 AB',
      brand: 'Toyota',
      model: 'Avanza',
      status: 'Tersedia',
    },
    {
      id_car : 'sfsdw43f',
      plateNumber: 'BK 2234 AB',
      brand: 'Mitsubishi',
      model: 'XForce',
      status: 'Tersedia',
    },
  ]

  const sampleVehicle = {
    plateNumber: 'BK 4562 RF',
    brand: 'Bugatti',
    model: 'Chiron',
    status: 'Tersedia',
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Sistem Peminjaman Kendaraan</Text>
      <Text style={styles.subtitle}>Dashboard Petugas Lapangan</Text>
      <View style={styles.inputBox}> 
        <Text style={styles.label}>Catatan Pemeriksaan Cepat:</Text> 
        <TextInput 
          style={styles.input} 
          placeholder="Ketik catatan kondisi unit..." 
          value={catatanPetugas} 
          onChangeText={(text) => setCatatanPetugas(text)} 
        /> 
      </View> 
      {/* Kartu informasi kendaraan dengan Flexbox */} 
      <View style={styles.card}> 
        <View style={styles.cardHeader}> 
          <Text style={styles.plateText}>{sampleVehicle.plateNumber}</Text> 
          <View style={styles.badge}> 
            <Text style={styles.badgeText}>{sampleVehicle.status}</Text> 
          </View> 
        </View> 
        <Text style={styles.vehicleName}> 
          {sampleVehicle.brand} {sampleVehicle.model} 
        </Text> 
        <TouchableOpacity 
          style={styles.button} 
          onPress={() => 
            navigation.navigate('Detail', { 
              vehicle: sampleVehicle, 
              note: catatanPetugas, 
            }) 
          } 
        > 
          <Text style={styles.buttonText}>Lihat Detail Unit</Text> 
        </TouchableOpacity> 
      </View> 
    </SafeAreaView>
  )
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#b9f1ff',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 20,
  },
  inputBox: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    elevation: 3, // Efek bayangan pada Android 
  },
  cardHeader: {
    flexDirection: 'row', // Menyusun plat nomor & status secara horizontal 
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  plateText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  badge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    color: '#166534',
    fontSize: 12,
    fontWeight: 'bold',
  },
  vehicleName: {
    fontSize: 15,
    color: '#4B5563',
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
})