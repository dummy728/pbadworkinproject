import React from 'react'; 
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'; 
export default function DetailScreen({ route, navigation }: any) { 
  // Menerima data yang dikirimkan melalui parameter navigasi 
  const { vehicle, note } = route.params; 
  return ( 
    <View style={styles.container}> 
      <View style={styles.detailCard}> 
        <Text style={styles.heading}>Informasi Detail Unit</Text> 
        <View style={styles.row}> 
          <Text style={styles.field}>Nomor Polisi:</Text> 
          <Text style={styles.value}>{vehicle.plateNumber}</Text> 
        </View> 
        <View style={styles.row}> 
          <Text style={styles.field}>Merek & Tipe:</Text> 
          <Text style={styles.value}> 
            {vehicle.brand} {vehicle.model} 
          </Text> 
        </View> 
        <View style={styles.row}> 
          <Text style={styles.field}>Status Unit:</Text> 
          <Text style={styles.value}>{vehicle.status}</Text> 
        </View> 
        <View style={styles.noteBox}> 
          <Text style={styles.field}>Catatan Petugas:</Text> 
          <Text style={styles.noteValue}> 
            {note ? note : 'Tidak ada catatan tambahan.'} 
          </Text> 
        </View> 
      </View> 
 
      <TouchableOpacity 
        style={styles.backButton} 
        onPress={() => navigation.goBack()} 
      > 
        <Text style={styles.backButtonText}>Kembali ke Beranda</Text> 
      </TouchableOpacity> 
    </View> 
  ); 
} 

const styles = StyleSheet.create({ 
  container: { 
    flex: 1, 
    backgroundColor: '#F3F4F6', 
    padding: 20, 
  }, 
  detailCard: { 
    backgroundColor: '#FFFFFF', 
    borderRadius: 12, 
    padding: 20, 
    marginBottom: 20, 
    elevation: 2, 
  }, 
  heading: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: '#111827', 
    marginBottom: 16, 
    borderBottomWidth: 1, 
    borderBottomColor: '#E5E7EB', 
    paddingBottom: 8, 
    }, 
  row: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: 12, 
  }, 
  field: { 
    fontSize: 14, 
    color: '#6B7280', 
  }, 
  value: { 
    fontSize: 14, 
    fontWeight: 'bold', 
    color: '#1F2937', 
  }, 
  noteBox: { 
    marginTop: 8, 
    paddingTop: 12, 
    borderTopWidth: 1, 
    borderTopColor: '#E5E7EB', 
  }, 
  noteValue: { 
    fontSize: 14, 
    color: '#111827', 
    marginTop: 4, 
    fontStyle: 'italic', 
  }, 
  backButton: { 
    backgroundColor: '#4B5563', 
    paddingVertical: 12, 
    borderRadius: 8, 
    alignItems: 'center', 
  }, 
  backButtonText: { 
    color: '#FFFFFF', 
    fontWeight: 'bold', 
    fontSize: 14, 
  }, 
}); 