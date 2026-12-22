import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function CustomAlert({ visible, title, message, onCancel, onDelete, theme }) {
  return (
    <Modal visible={visible} transparent={true} animationType="fade">
      <View style={styles.overlay}>
        {/* 🎨 The Custom Designed Container */}
        <View style={[styles.alertContainer, { backgroundColor: theme.containerBackground || '#FFF' }]}>
          
          <Text style={[styles.title, { color: theme.text || '#000' }]}>{title}</Text>
          <Text style={styles.message}>{message}</Text>

          {/* 🔘 Row of Custom Styled Buttons */}
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
              <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  alertContainer: { width: '80%', padding: 25, borderRadius: 20, alignItems: 'center', elevation: 10 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  message: { fontSize: 15, color: '#777', textAlign: 'center', marginBottom: 25 },
  buttonRow: { flexDirection: 'row', width: '100%', justifyContent: 'space-between' },
  cancelButton: { flex: 1, paddingVertical: 12, marginRight: 10, borderRadius: 12, alignItems: 'center', backgroundColor: '#F0F0F0' },
  deleteButton: { flex: 1, paddingVertical: 12, marginLeft: 10, borderRadius: 12, alignItems: 'center', backgroundColor: '#FF3B30' },
  cancelText: { color: '#333', fontWeight: 'bold', fontSize: 16 },
  deleteText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
});