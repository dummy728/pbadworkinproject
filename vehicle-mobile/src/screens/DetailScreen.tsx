
import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';

export default function DetailScreen({ route, navigation }: any) {
  const { vehicle, note } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* Vehicle Image */}
        <View style={styles.imageContainer}>
          <Image
            source={{
              uri: `http://172.22.118.23:3000${vehicle.image_path}`,
            }}
            style={styles.vehicleImage}
            resizeMode="contain"
          />
        </View>

        {/* Vehicle Identity */}
        <View style={styles.identitySection}>
          <Text style={styles.plateText}>
            {vehicle.plate_number}
          </Text>

          <Text style={styles.vehicleName}>
            {vehicle.brand} {vehicle.model}
          </Text>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {vehicle.status}
            </Text>
          </View>
        </View>

        {/* Vehicle Information */}
        <View style={styles.detailCard}>
          <Text style={styles.sectionTitle}>
            Informasi Kendaraan
          </Text>

          <View style={styles.infoRow}>
            <Text style={styles.field}>Merek</Text>
            <Text style={styles.value}>{vehicle.brand}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.field}>Model</Text>
            <Text style={styles.value}>{vehicle.model}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.field}>Nomor Polisi</Text>
            <Text style={styles.value}>
              {vehicle.plate_number}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.field}>Status Unit</Text>
            <Text style={styles.value}>{vehicle.status}</Text>
          </View>
        </View>

        {/* Officer Notes */}
        <View style={styles.noteCard}>
          <Text style={styles.sectionTitle}>
            Catatan Petugas
          </Text>

          <Text style={styles.noteValue}>
            {note || 'Tidak ada catatan tambahan.'}
          </Text>
        </View>

      </ScrollView>

      {/* Back Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.8}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>
            Kembali ke Beranda
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 24,
  },

  // Vehicle Image
  imageContainer: {
    width: '100%',
    height: 230,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: 18,
    elevation: 2,
  },

  vehicleImage: {
    width: '100%',
    height: '100%',
  },

  // Vehicle Identity
  identitySection: {
    marginBottom: 22,
  },

  plateText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 1,
    marginBottom: 5,
  },

  vehicleName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 12,
  },

  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1D4ED8',
    textTransform: 'capitalize',
  },

  // Information Card
  detailCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    marginBottom: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 18,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },

  field: {
    fontSize: 14,
    color: '#64748B',
  },

  value: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
  },

  // Officer Notes
  noteCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },

  noteValue: {
    fontSize: 14,
    lineHeight: 22,
    color: '#475569',
    backgroundColor: '#F8FAFC',
    padding: 14,
    borderRadius: 10,
  },

  // Footer
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },

  backButton: {
    backgroundColor: '#1E293B',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },

  backButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
});
