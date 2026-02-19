import { StyleSheet, Text, TextInput, TextInputProps, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors } from '@scr/theme';



type InputFieldProps = {
    label?: string,
    placeholder: string,
    value?: string,
    errortext?: string,
    onChangeText?: (text: string) => void;
    keyBoardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
    secureEntryText?: boolean,
    multiline?: boolean,
    maxLength?: number,
    autoCorrect?: boolean,
    returnKeyType?: 'done' | 'go' | 'next' | 'search' | 'send';
    spellCheck?: boolean,
    containerStyle?: object;
    inputStyle?: object;
    refernece?: React.RefObject<TextInput>;
    onSubmitEditing?: TextInputProps['onSubmitEditing'];
};


const CustomInputFiled: React.FC<InputFieldProps> = ({
    label,
    placeholder,
    value,
    errortext,
    onChangeText,
    keyBoardType = 'default',
    secureEntryText = false,
    returnKeyType = 'next',
    multiline = false,
    maxLength = 100,
    autoCorrect = true,
    spellCheck = true,
    containerStyle,
    refernece,
    onSubmitEditing,
}) => {
    const [issecure, setsecure] = useState(secureEntryText);
    return (
        <View>
            <View style={[styles.inputcontainer, containerStyle]}>

                <TextInput style={styles.input}
                    placeholder={placeholder}
                    placeholderTextColor={Colors.gray}
                    keyboardType={keyBoardType}
                    value={value}
                    onChangeText={onChangeText}
                    secureTextEntry={issecure}
                    multiline={multiline}
                    maxLength={maxLength}
                    autoCorrect={autoCorrect}
                    returnKeyType={returnKeyType}
                    scrollEnabled={true}
                    spellCheck={spellCheck}
                    underlineColorAndroid="transparent"
                    ref={refernece}
                    onSubmitEditing={onSubmitEditing}

                />
                {secureEntryText && (
                    <TouchableOpacity
                        style={styles.eyecontainer}
                        onPress={() => setsecure(!issecure)}
                    >
                        <Ionicons
                            name={issecure ? 'eye-off-outline' : 'eye-outline'}
                            size={20}
                            color={Colors.gray}
                        />
                    </TouchableOpacity>
                )}

            </View>
            <Text style={styles.errorText}>{errortext}</Text>
        </View>
    )
}

export default CustomInputFiled

const styles = StyleSheet.create({
    inputcontainer: {
        borderWidth: 1,
        height: 50,
        borderColor: Colors.lightgray,
        borderRadius: 5,
    },

    input: {
        color: 'black',
        paddingLeft: 15
    },
    eyecontainer: {

        position: 'absolute',
        right: 15,
        top: 10
    },
    errorText: {
        color: 'red',
        fontSize: 9
    },
})