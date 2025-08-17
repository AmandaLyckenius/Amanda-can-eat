import { Pressable, Text } from "react-native";
import { ButtonProps } from "../types/Button";

export default function ImagePickerButton(props: ButtonProps){
    return(
        <Pressable onPress={props.onPress}>
            {props.icon}
            <Text>{props.label}</Text>
        </Pressable>
    )
}