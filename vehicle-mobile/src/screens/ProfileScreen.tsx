import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

export default function ProfileScreen() {
  const { username, userToken, signOut } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      'Konfirmasi Logout',
      'Apakah Anda yakin ingin keluar dari aplikasi?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Keluar',
          style: 'destructive',
          onPress: async () => {
            await signOut();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.profileCard}>
        <Ionicons name="person-circle-outline" size={80} color="#2563EB" />
        <Text style={styles.usernameText}>{username || 'Pengguna Aktif'}</Text>
        <Text style={styles.roleText}>Status Sesi: Terautentikasi (JWT Aktif)</Text>

        <View style={styles.tokenBox}>
          <Text style={styles.tokenLabel}>Cuplikan Token Tersimpan:</Text>
          <Text style={styles.tokenValue} numberOfLines={1}>
            {userToken ? `${userToken.substring(0, 28)}...` : '-'}
          </Text>
        </View>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={20} color="#FFFFFF" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    padding: 20,
    justifyContent: 'space-between',
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    elevation: 2,
    marginTop: 20,
  },
  usernameText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 10,
  },
  roleText: {
    fontSize: 14,
    color: '#16A34A',
    fontWeight: '600',
    marginTop: 4,
  },
  tokenBox: {
    width: '100%',
    backgroundColor: '#F9FAFB',
    padding: 12,
    borderRadius: 8,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  tokenLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  tokenValue: {
    fontSize: 12,
    color: '#374151',
    fontFamily: 'monospace',
  },
  logoutButton: {
    backgroundColor: '#DC2626',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 10,
    marginBottom: 20,
  },
  logoutText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 8,
  },
});