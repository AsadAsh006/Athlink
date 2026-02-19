import { AppStyle, Colors } from '@scr/theme';
import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Animated,
  TextInputKeyPressEventData,
  NativeSyntheticEvent,
} from 'react-native';


interface OTPInputProps {
  length?: number;
  onOTPComplete: (otp: string) => void;
}

const OTPInput: React.FC<OTPInputProps> = ({ length = 6, onOTPComplete }) => {
  const [otp, setOtp] = useState<string[]>(new Array(length).fill(''));
  const animations = useRef<Animated.Value[]>(new Array(length).fill(null).map(() => new Animated.Value(1))).current;
  const inputsRef = useRef<(TextInput | null)[]>(new Array(length).fill(null));

  useEffect(() => {
    if (otp.join('').length === length) {
      onOTPComplete(otp.join(''));
    }
  }, [otp, length, onOTPComplete]);

  const handleFocus = (index: number) => {
    Animated.spring(animations[index], {
      toValue: 1.2,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const handleBlur = (index: number) => {
    Animated.spring(animations[index], {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start(); 0
  };

  const handleChange = (value: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: NativeSyntheticEvent<TextInputKeyPressEventData>, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && index > 0 && otp[index] === '') {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const renderInputs = () => {
    return otp.map((value, index) => (
      <Animated.View
        key={index}
        style={[
          styles.inputContainer,
          { transform: [{ scale: animations[index] }] },
          { backgroundColor: value ? Colors.blue : Colors.transparent }
        ]}
      >
        <TextInput
          ref={(ref) => inputsRef.current[index] = ref}
          style={styles.input}
          keyboardType="numeric"
          maxLength={1}
          value={otp[index]}
          onFocus={() => handleFocus(index)}
          onBlur={() => handleBlur(index)}
          onChangeText={(value) => handleChange(value, index)}
          onKeyPress={(e) => handleKeyPress(e, index)}
          autoFocus={index === 0}
        />
      </Animated.View>
    ));
  };

  return (
    <View style={styles.container}>
      {renderInputs()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 20,

  },
  inputContainer: {
    borderWidth: 1,
    borderColor: Colors.lightgray,
    ...AppStyle.FlexBox.center,
    height: 56,
    width: 55.6,

    marginRight: 10,
    borderRadius: 8,
  },
  input: {
    fontSize: 20,
    color: Colors.white,
    fontWeight: '500',
    textAlign: 'center',
  },
});

export default OTPInput;
