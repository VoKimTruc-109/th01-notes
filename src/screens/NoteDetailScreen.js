
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

export default function NoteDetailScreen({
  note,
  onBack,
  onEdit,
  onDelete,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack}
        >
          <Text style={styles.backText}>‹ Quay lại</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.editButton}
          onPress={onEdit}
        >
          <Text style={styles.editText}>Chỉnh sửa</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>{note.title}</Text>

        <View style={styles.divider} />

        <Text style={styles.content}>{note.content}</Text>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={onDelete}
          activeOpacity={0.8}
        >
          <Text style={styles.deleteText}>Xóa ghi chú</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
    paddingTop: 55,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  backButton: {
    paddingVertical: 8,
  },
  backText: {
    color: '#3867D6',
    fontSize: 16,
    fontWeight: '600',
  },
  editButton: {
    backgroundColor: '#EAF0FF',
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 8,
  },
  editText: {
    color: '#3867D6',
    fontSize: 14,
    fontWeight: '600',
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 20,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginBottom: 20,
  },
  content: {
    fontSize: 16,
    color: '#444444',
    lineHeight: 27,
  },
  deleteButton: {
    backgroundColor: '#FEE2E2',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 35,
    marginBottom: 20,
  },
  deleteText: {
    color: '#DC2626',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
