import { launchCameraAsync, launchImageLibraryAsync, requestCameraPermissionsAsync, requestMediaLibraryPermissionsAsync } from "expo-image-picker";
import { useState } from "react";
import { View, Text, Button, Image, StyleSheet } from "react-native";

export default function HomeScreen() {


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


    return(
        <View>
            <Text>Can Amanda eat</Text>
            
            <Button title='Take photo' onPress={pickImage}></Button>
            
            <Button title="Choose image from gallery" onPress={chooseImage}></Button>
            
            {image && <Image source={{ uri: image }} style={{ width: 200, height: 200 }} />}
        </View>
    )
}