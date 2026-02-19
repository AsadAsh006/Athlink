import { DarkTheme, DefaultTheme } from "@react-navigation/native";
import Colors from "./Colors";



export const lightTheme: any = {
    ...DefaultTheme,
    colors: {
        ...DefaultTheme.colors,
        red: Colors.ButtonColor

    }
};

export const Darktheme: any = {
    ...DarkTheme,
    colors: {
        ...DefaultTheme.colors,
        red: Colors.ButtonColor,
    }

};