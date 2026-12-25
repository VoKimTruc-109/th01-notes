import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

export default function NoteFormScreen({
  note,
  onSave,
  onCancel,
}) {
  const [title, setTitle] = useState(note ? note.title : '');
  const [content, setContent] = useState(note ? note.content : '');
  const [errorMessage, setErrorMessage] = useState('');

  // Kiểm tra và lưu ghi chú
  const handleSave = () => {
    if (!title.trim() || !content.trim()) {
      setErrorMessage(
        'Vui lòng nhập đầy đủ tiêu đề và nội dung.'
      );
      return;
    }

    setErrorMessage('');

    onSave({
      title: title.trim(),
      content: content.trim(),
    });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      keyboardShouldPersistTaps="handled"
    >
      <TouchableOpacity
        style={styles.backButton}
        onPress={onCancel}
      >
        <Text style={styles.backText}>‹ Quay lại</Text>
      </TouchableOpacity>

      <Text style={styles.heading}>
        {note ? 'Chỉnh sửa ghi chú' : 'Tạo ghi chú mới'}
      </Text>

      <Text style={styles.label}>Tiêu đề</Text>

      <TextInput
        style={styles.titleInput}
        placeholder="Nhập tiêu đề ghi chú..."
        value={title}
        onChangeText={(value) => {
          setTitle(value);
          setErrorMessage('');
        }}
        maxLength={100}
      />

      <Text style={styles.label}>Nội dung</Text>

      <TextInput
        style={styles.contentInput}
        placeholder="Nhập nội dung ghi chú..."
        value={content}
        onChangeText={(value) => {
          setContent(value);
          setErrorMessage('');
        }}
        multiline
        textAlignVertical="top"
      />

      {/* Hiển thị thông báo lỗi */}
      {errorMessage !== '' && (
        <Text style={styles.errorText}>
          {errorMessage}
        </Text>
      )}

      <TouchableOpacity
        style={styles.saveButton}
        onPress={handleSave}
        activeOpacity={0.8}
      >
        <Text style={styles.saveButtonText}>
          Lưu ghi chú
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.cancelButton}
        onPress={onCancel}
      >
        <Text style={styles.cancelButtonText}>Hủy</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  contentContainer: {
    padding: 20,
    paddingTop: 55,
    flexGrow: 1,
  },
  backButton: {
    marginBottom: 25,
  },
  backText: {
    color: '#3867D6',
    fontSize: 16,
    fontWeight: '600',
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 30,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 10,
  },
  titleInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    marginBottom: 22,
  },
  contentInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    minHeight: 180,
    marginBottom: 15,
  },
  errorText: {
    color: '#DC2626',
    fontSize: 14,
    marginBottom: 15,
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: '#3867D6',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cancelButton: {
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  cancelButtonText: {
    color: '#666666',
    fontSize: 15,
  },
});
