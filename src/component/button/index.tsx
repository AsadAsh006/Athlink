import React from 'react';
import { TouchableOpacity, StyleSheet, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { AppStyle, Colors } from '@scr/theme';
import CustomText from '../text';

type CustomButtonProps = {
    title: string;
    onPress: () => void;
    buttonStyle?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
    disabled?: boolean; // Add disabled prop
};

const CustomButton: React.FC<CustomButtonProps> = ({ title, onPress, buttonStyle, textStyle, disabled }) => {
    return (
        <TouchableOpacity
            style={[styles.button, buttonStyle, disabled ? styles.disabledButton : null]} // Add disabled styles
            onPress={disabled ? undefined : onPress} // Disable onPress functionality
            activeOpacity={disabled ? 1 : 0.7} // Change opacity when disabled
        >
            <CustomText
                textStyle={[styles.buttonText, textStyle, disabled ? styles.disabledText : null]} // Adjust text style when disabled
                text={title}
            />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        ...AppStyle.FlexBox.center,
        backgroundColor: Colors.red,
        height: 56,
        padding: 10,
        borderRadius: 12,
        marginTop: 15,
    },
    buttonText: {
        color: Colors.white,
        ...AppStyle.Fonts.f14,
    },
    disabledButton: {
        backgroundColor: Colors.gray, // Change to your desired disabled color
    },
    disabledText: {
        color: Colors.white, // Change to your desired disabled text color
    },
});

export default CustomButton;
