import { launchCameraAsync, launchImageLibraryAsync, requestCameraPermissionsAsync, requestMediaLibraryPermissionsAsync } from "expo-image-picker";
import { useState } from "react";
import { View, Text, Button, Image, StyleSheet } from "react-native";
import ImagePickerButton from "../components/ImagePickerButton";

export default function HomeScreen() {


    const [image, setImage] = useState<string | null>(null);

    const takePicture = async () => {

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

            <ImagePickerButton label={"Take picture"} onPress={takePicture }/>
            <ImagePickerButton label={"Choose picture from gallery"} onPress={chooseImage}/>
            
            {image && <Image source={{ uri: image }} style={{ width: 200, height: 200 }} />}
        </View>
    )
}