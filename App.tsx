import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Button, StyleSheet, Text, View, Image } from 'react-native';
import { launchCameraAsync } from 'expo-image-picker';
import { launchImageLibraryAsync } from 'expo-image-picker';
import { requestMediaLibraryPermissionsAsync } from 'expo-image-picker';
import { requestCameraPermissionsAsync } from 'expo-image-picker';

export default function App() {





  return (
    <View style={styles.container}>
     


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
