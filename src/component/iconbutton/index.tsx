// CustomButton.tsx
import React from 'react';
import { TouchableOpacity, Text, Image, View, StyleSheet, StyleProp, ViewStyle, TextStyle } from 'react-native';
import CustomText from '../text';
import { AppStyle, Colors } from '@scr/theme';


interface CustomButtonProps {
    title: string;
    onPress: () => void;
    iconSource?: any; // Can be a URI or require statement
    buttonStyle?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
}

const IconButton: React.FC<CustomButtonProps> = ({ title, onPress, iconSource, buttonStyle, textStyle }) => {
    return (
        <TouchableOpacity style={[styles.button, buttonStyle]} onPress={onPress}>
            <View style={styles.content}>
                <Image source={iconSource} style={styles.icon} resizeMode='contain' />
                <CustomText textStyle={[styles.buttonText, textStyle]} text={title} />
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        flexDirection: 'row',
        backgroundColor: Colors.white,
        height: 56,
        padding: 10,
        paddingLeft: 20.6,
        borderRadius: 12,
        marginTop: 15 // Default background color
    },
    content: {
        ...AppStyle.FlexBox.rowaligncenter,
        ...AppStyle.FlexBox.flex1


    },
    icon: {
        width: 17,
        height: 21,

        // Space between icon and text
    },
    buttonText: {
        color: Colors.darkblack,
        textAlign: 'center',
        ...AppStyle.FlexBox.flex1,
    },
});

export default IconButton;
