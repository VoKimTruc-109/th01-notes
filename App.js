
import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  useWindowDimensions,
  Alert,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

import NotesListScreen from './src/screens/NotesListScreen';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteFormScreen from './src/screens/NoteFormScreen';

export default function App() {
  const [notes, setNotes] = useState([
    {
      id: 1,
      title: 'Học React Native',
      content: 'Tìm hiểu Component, Props và State trong React Native.',
    },
    {
      id: 2,
      title: 'Thực hành Expo',
      content: 'Tạo ứng dụng ghi chú bằng Expo và kiểm tra trên iPhone.',
    },
  ]);

  const [currentScreen, setCurrentScreen] = useState('list');
  const [selectedNote, setSelectedNote] = useState(null);

  // Kiểm tra kích thước màn hình
  const { width } = useWindowDimensions();
  const isWeb = width > 600;

  // Mở chi tiết ghi chú
  const handleSelectNote = (note) => {
    setSelectedNote(note);
    setCurrentScreen('detail');
  };

  // Mở màn hình thêm ghi chú
  const handleAddNote = () => {
    setSelectedNote(null);
    setCurrentScreen('form');
  };

  // Mở màn hình chỉnh sửa
  const handleEditNote = () => {
    setCurrentScreen('form');
  };

  // Lưu ghi chú mới hoặc cập nhật ghi chú
  const handleSaveNote = (noteData) => {
    if (selectedNote) {
      setNotes((oldNotes) =>
        oldNotes.map((item) =>
          item.id === selectedNote.id
            ? { ...item, ...noteData }
            : item
        )
      );
    } else {
      const newNote = {
        id: Date.now(),
        ...noteData,
      };

      setNotes((oldNotes) => [...oldNotes, newNote]);
    }

    setSelectedNote(null);
    setCurrentScreen('list');
  };

  // Xác nhận và xóa ghi chú
  const handleDeleteNote = () => {
    const confirmDelete = () => {
      setNotes((oldNotes) =>
        oldNotes.filter(
          (item) => item.id !== selectedNote.id
        )
      );

      setSelectedNote(null);
      setCurrentScreen('list');
    };

    if (!selectedNote) return;

    if (Platform.OS === 'web') {
      const confirmed = window.confirm(
        'Bạn có chắc chắn muốn xóa ghi chú này?'
      );

      if (confirmed) {
        confirmDelete();
      }
    } else {
      Alert.alert(
        'Xác nhận xóa',
        'Bạn có chắc chắn muốn xóa ghi chú này?',
        [
          {
            text: 'Hủy',
            style: 'cancel',
          },
          {
            text: 'Xóa',
            style: 'destructive',
            onPress: confirmDelete,
          },
        ]
      );
    }
  };

  // Quay lại danh sách
  const handleBackToList = () => {
    setSelectedNote(null);
    setCurrentScreen('list');
  };

  // Hủy thao tác thêm hoặc sửa
  const handleCancelForm = () => {
    setCurrentScreen(selectedNote ? 'detail' : 'list');
  };

  return (
    <View style={styles.appContainer}>
      <View
        style={[
          styles.mobileContainer,
          isWeb && styles.webContainer,
        ]}
      >
        <StatusBar style="dark" />

        {currentScreen === 'list' && (
          <NotesListScreen
            notes={notes}
            onSelectNote={handleSelectNote}
            onAddNote={handleAddNote}
          />
        )}

        {currentScreen === 'detail' && selectedNote && (
          <NoteDetailScreen
            note={selectedNote}
            onBack={handleBackToList}
            onEdit={handleEditNote}
            onDelete={handleDeleteNote}
          />
        )}

        {currentScreen === 'form' && (
          <NoteFormScreen
            note={selectedNote}
            onSave={handleSaveNote}
            onCancel={handleCancelForm}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    width: '100%',
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
  },

  mobileContainer: {
    flex: 1,
    width: '100%',
    backgroundColor: '#FFFFFF',
  },

  webContainer: {
    maxWidth: 430,
    width: '100%',
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#DDDDDD',
  },
});
