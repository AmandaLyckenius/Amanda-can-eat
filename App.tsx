import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Button, StyleSheet, Text, View, Image } from 'react-native';
import { launchCameraAsync } from 'expo-image-picker';
import { launchImageLibraryAsync } from 'expo-image-picker';
import { requestMediaLibraryPermissionsAsync } from 'expo-image-picker';
import { requestCameraPermissionsAsync } from 'expo-image-picker';

export default function App() {


  const [image, setImage] = useState<string | null>(null);

  const pickImage = async () => {

    const permission = await requestCameraPermissionsAsync();

    if (permission.granted){
      const result = await launchCameraAsync();

      if (!result.canceled){
        setImage(result.assets[0].uri)
      }
    }
    console.log("knappen trycktes")
  }

  const chooseImage = async () => {
    const permission = await requestMediaLibraryPermissionsAsync();

    if (permission.granted){
      const result = await launchImageLibraryAsync();

      if (!result.canceled) {
        setImage(result.assets[0].uri)
      }

    }
    
  }


  return (
    <View style={styles.container}>
     
      <Text>Can Amanda eat</Text>

      <Button title='Take photo' onPress={pickImage}></Button>

      <Button title="Choose image from gallery" onPress={chooseImage}></Button>

      {image && <Image source={{ uri: image }} style={{ width: 200, height: 200 }} />}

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
