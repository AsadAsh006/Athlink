import { Colors } from '@scr/theme';
import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Animated,
    TouchableWithoutFeedback,
    StyleSheet,
    ViewStyle,
} from 'react-native';

// Define props type
interface CustomSwitchProps {
    onValueChange: (value: boolean) => void;
    disabled?: boolean;
    swithcontainerstyle?: ViewStyle
    switchcirclestyle?: ViewStyle
}

const CustomSwitch: React.FC<CustomSwitchProps> = ({ onValueChange, disabled = false, swithcontainerstyle, switchcirclestyle }) => {
    const [switchValue, setSwitchValue] = useState<boolean>(false);
    const translateX = useRef(new Animated.Value(switchValue ? 24 : 0)).current;

    useEffect(() => {
        Animated.timing(translateX, {
            toValue: switchValue ? 18 : 0,
            duration: 200,
            useNativeDriver: true,
        }).start();
    }, [switchValue]);

    const toggleSwitch = () => {
        if (!disabled) {
            const newValue = !switchValue;
            setSwitchValue(newValue);
            onValueChange(newValue);
        }
    };

    const switchContainerStyle = [
        styles.switchContainer,
        swithcontainerstyle,
        { backgroundColor: disabled ? Colors.gray : (switchValue ? Colors.red : Colors.gray) },
    ];

    return (
        <TouchableWithoutFeedback onPress={toggleSwitch} disabled={disabled}>
            <View style={switchContainerStyle}>
                <Animated.View
                    style={[
                        styles.switchCircle,
                        switchcirclestyle,
                        {
                            transform: [{ translateX }],
                        },
                    ]}
                />
            </View>
        </TouchableWithoutFeedback>
    );
};

const styles = StyleSheet.create({
    switchContainer: {
        width: 40,
        height: 22,
        borderRadius: 15,
        justifyContent: 'center',
        padding: 2,
    },
    switchCircle: {
        width: 18,
        height: 18,
        borderRadius: 13,
        backgroundColor: Colors.white,
    },
});

export default CustomSwitch;
