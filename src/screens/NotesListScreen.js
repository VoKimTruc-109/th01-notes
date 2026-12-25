
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';

import NoteCard from '../components/NoteCard';

export default function NotesListScreen({
  notes,
  onSelectNote,
  onAddNote,
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Ghi chú của tôi</Text>

      <Text style={styles.subtitle}>
        Lưu giữ những ý tưởng của bạn
      </Text>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onPress={() => onSelectNote(item)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Chưa có ghi chú nào. Hãy tạo ghi chú mới!
          </Text>
        }
        showsVerticalScrollIndicator={false}
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={onAddNote}
        activeOpacity={0.8}
      >
        <Text style={styles.addButtonText}>
          + Tạo ghi chú mới
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    padding: 20,
    paddingTop: 55,
  },
  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#222222',
  },
  subtitle: {
    fontSize: 14,
    color: '#777777',
    marginTop: 6,
    marginBottom: 24,
  },
  emptyText: {
    textAlign: 'center',
    color: '#888888',
    marginTop: 50,
    fontSize: 15,
  },
  addButton: {
    backgroundColor: '#3867D6',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 10,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
