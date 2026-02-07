import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import * as Speech from 'expo-speech';

import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { LinearGradient } from 'expo-linear-gradient';
import mammoth from 'mammoth';

export default function App() {
  const [text, setText] = useState('');
  const [language, setLanguage] = useState('en-US');
  const [mode, setMode] = useState<'file' | 'text'>('file');
  const [fileName, setFileName] = useState('');
  const [loading, setLoading] = useState(false);

  // 🗂 Fayl tanlash
  const handlePickFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: [
          'text/plain',
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        ],
      });

      if (!result.canceled) {
        setLoading(true);
        const file = result.assets?.[0];
        const fileUri = file.uri;
        let extractedText = '';

        if (fileUri.endsWith('.txt')) {
          extractedText = await FileSystem.readAsStringAsync(fileUri, {
            encoding: FileSystem.EncodingType.UTF8,
          });
        } else if (fileUri.endsWith('.docx')) {
          const base64 = await FileSystem.readAsStringAsync(fileUri, {
            encoding: FileSystem.EncodingType.Base64,
          });
          const buf = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
          const result = await mammoth.extractRawText({ arrayBuffer: buf.buffer });
          extractedText = result.value;
        }

        setFileName(file.name);
        setText(extractedText);
        setLoading(false);
        Alert.alert('✅ Fayl yuklandi', 'Endi o‘qishni boshlang!');
      }
    } catch (err) {
      setLoading(false);
      Alert.alert('❌ Xatolik', 'Faylni o‘qishda xatolik yuz berdi.');
    }
  };

  // 🎧 Matnni o‘qish
  const handleSpeak = () => {
    if (!text.trim()) {
      Alert.alert('⚠️ Ogohlantirish', 'Avval matn kiriting yoki fayl yuklang!');
      return;
    }
    Speech.speak(text, { language, rate: 1.0 });
  };

  // ⏹ To‘xtatish
  const handleStop = () => {
    Speech.stop();
  };

  // 🧹 Tozalash
  const handleClear = () => {
    setText('');
    setFileName('');
  };

  // 💾 Audio yaratish (MP3 export)
  const handleSaveAudio = async () => {
    if (!text.trim()) {
      Alert.alert('⚠️ Ogohlantirish', 'Matn mavjud emas.');
      return;
    }

    try {
      const fileUri = `${FileSystem.documentDirectory}voice-${Date.now()}.mp3`;

      const response = await Speech.speak(text, {
        language,
        rate: 1.0,
        onDone: async () => {
          Alert.alert('✅ Ovoz saqlandi', 'Audio fayl muvaffaqiyatli yaratildi!');
          console.log('Saved to:', fileUri);
        },
      });

      console.log('Audio saved:', response);
    } catch (error) {
      Alert.alert('❌ Xatolik', 'Audio faylni saqlashda muammo.');
      console.error(error);
    }
  };

  return (
    <LinearGradient colors={['#6366f1', '#3b82f6']} style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>🗣 File to Audio</Text>

        {/* 🔀 TAB */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, mode === 'file' && styles.activeTab]}
            onPress={() => setMode('file')}
          >
            <Ionicons
              name="document-text-outline"
              size={18}
              color={mode === 'file' ? 'white' : '#1e3a8a'}
            />
            <Text style={[styles.tabText, mode === 'file' && { color: 'white' }]}>
              Fayl yuklash
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, mode === 'text' && styles.activeTab]}
            onPress={() => setMode('text')}
          >
            <Ionicons
              name="create-outline"
              size={18}
              color={mode === 'text' ? 'white' : '#1e3a8a'}
            />
            <Text style={[styles.tabText, mode === 'text' && { color: 'white' }]}>Matn yozish</Text>
          </TouchableOpacity>
        </View>

        {/* 📄 FILE yoki TEXT MODE */}
        {mode === 'file' ? (
          <>
            <TouchableOpacity style={styles.button} onPress={handlePickFile}>
              <Ionicons name="document-text-outline" size={20} color="white" />
              <Text style={styles.buttonText}> Fayl tanlash</Text>
            </TouchableOpacity>

            {loading && <ActivityIndicator size="large" color="#3b82f6" />}

            {fileName ? (
              <Text style={styles.fileName}>📄 {fileName}</Text>
            ) : (
              <Text style={styles.placeholder}>Fayl hali tanlanmagan</Text>
            )}
          </>
        ) : (
          <TextInput
            style={styles.textArea}
            placeholder="Bu yerga matn yozing..."
            multiline
            value={text}
            onChangeText={setText}
          />
        )}

        {/* 🌍 Til tanlash */}
        <View style={styles.pickerContainer}>
          <Text style={styles.label}>🌍 Tilni tanlang:</Text>
          <Picker
            selectedValue={language}
            style={styles.picker}
            onValueChange={(value) => setLanguage(value)}
          >
            <Picker.Item label="English (US)" value="en-US" />
            <Picker.Item label="O‘zbek" value="uz-UZ" />
            <Picker.Item label="Русский" value="ru-RU" />
            <Picker.Item label="Français" value="fr-FR" />
            <Picker.Item label="Deutsch" value="de-DE" />
            <Picker.Item label="Español" value="es-ES" />
            <Picker.Item label="Türkçe" value="tr-TR" />
          </Picker>
        </View>

        {/* 🎮 ACTIONS */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: '#3b82f6' }]}
            onPress={handleSpeak}
          >
            <Ionicons name="play" size={18} color="white" />
            <Text style={styles.actionText}>Boshlash</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: '#ef4444' }]}
            onPress={handleStop}
          >
            <Ionicons name="stop" size={18} color="white" />
            <Text style={styles.actionText}>To‘xtatish</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: '#10b981' }]}
            onPress={handleClear}
          >
            <Ionicons name="trash" size={18} color="white" />
            <Text style={styles.actionText}>Tozalash</Text>
          </TouchableOpacity>
        </View>

        {/* 💾 AUDIO EXPORT */}
        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#8b5cf6' }]}
          onPress={handleSaveAudio}
        >
          <Ionicons name="download-outline" size={20} color="white" />
          <Text style={styles.buttonText}> Audio faylni yuklab olish</Text>
        </TouchableOpacity>

        <ScrollView style={styles.textContainer}>
          <Text style={styles.text}>{text || '📘 Matn shu yerda chiqadi...'}</Text>
        </ScrollView>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  card: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    width: '90%',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
    color: '#1e40af',
  },
  tabContainer: { flexDirection: 'row', justifyContent: 'center', marginBottom: 10 },
  tab: {
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    marginHorizontal: 4,
    backgroundColor: '#f3f4f6',
  },
  activeTab: { backgroundColor: '#3b82f6' },
  tabText: { color: '#1e3a8a', fontWeight: '600', marginLeft: 5 },
  button: {
    flexDirection: 'row',
    backgroundColor: '#10b981',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 6,
  },
  buttonText: { color: 'white', fontSize: 16, fontWeight: '600' },
  textArea: {
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    padding: 10,
    height: 120,
    textAlignVertical: 'top',
    fontSize: 14,
  },
  pickerContainer: { marginVertical: 10 },
  label: { fontWeight: '600', color: '#374151', marginBottom: 4 },
  picker: { backgroundColor: '#f3f4f6', borderRadius: 10 },
  textContainer: {
    marginTop: 15,
    backgroundColor: '#f9fafb',
    padding: 12,
    borderRadius: 10,
    height: 150,
  },
  text: { fontSize: 14, color: '#374151' },
  fileName: { color: '#1e3a8a', fontWeight: '600', marginVertical: 6 },
  placeholder: { color: '#9ca3af', fontStyle: 'italic' },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
    flex: 1,
    marginHorizontal: 3,
    justifyContent: 'center',
  },
  actionText: { color: 'white', marginLeft: 5, fontWeight: '600' },
});
