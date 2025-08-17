import { ReactNode } from "react";

export interface ButtonProps{
    label: string,
    onPress: () => {},
    icon?: ReactNode
}