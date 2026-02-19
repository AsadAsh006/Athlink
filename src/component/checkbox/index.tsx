import { useTheme } from '@react-navigation/native';
import { AppStyle, Colors } from '@scr/theme';
import React, { useEffect, useRef } from 'react';
import { View, TouchableOpacity, StyleSheet, Animated, GestureResponderEvent, ViewStyle } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons'; // Adjust the icon import based on your icon library
import CustomText from '../text';


interface CustomCheckboxProps {
  label?: string;
  checked?: boolean;
  onPress?: (event: GestureResponderEvent) => void;
  containerstyle?: ViewStyle
}

const CustomCheckbox: React.FC<CustomCheckboxProps> = ({ label, checked, onPress, containerstyle }) => {
  const { colors } = useTheme();
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: checked ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [checked]);

  const scale = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const opacity = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  // Explicitly define the style return type
  const checkboxStyle = (colors: any, checked: any): ViewStyle => ({
    height: 21,
    width: 21,
    borderRadius: 3,
    borderWidth: checked ? 0 : 1.5,
    borderColor: Colors.lightgray,
    marginRight: 10,
    backgroundColor: checked ? Colors.red : 'transparent',
  });

  return (
    <TouchableOpacity onPress={onPress} style={[styles.container, containerstyle]}>
      <View style={[AppStyle.FlexBox.center, checkboxStyle(colors, checked)]}>
        <Animated.View
          style={[
            AppStyle.FlexBox.center,
            {
              transform: [{ scale }],
              opacity,
            },
          ]}
        >
          <Icon name="check" size={20} color="white" />
        </Animated.View>
      </View>
      <CustomText text={label} textStyle={StyleSheet.flatten([AppStyle.Fonts.f16, { color: Colors.black }])} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    ...AppStyle.FlexBox.row,
    marginVertical: 10,
  },
});

export default CustomCheckbox;
