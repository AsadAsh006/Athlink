import { StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { Colors } from '../../theme'
import CustomText from '../text'
import CustomDatePicker from '../datepicker';
import Dropdown from '../dropdown';

interface EditProfileDataProps {
    edit?: boolean,
    name?: boolean,
    input?: boolean,
    gender?: boolean,
    options?: Option[],
    onPress?: boolean,
    toggleDropdown?: () => void,
    onselect?: () => void,
    date?: boolean,
    onDateChange?: (date: string) => void;
    title?: any,
    isDropdownOpen?: boolean,
    placeholder?: string,
    onChangeText?: () => void,
    value?: string,

}

interface Option {
    label: string;
    value: string;
    icon?: any; // Add an optional icon property for images
}

const Editprofilecomponent: React.FC<EditProfileDataProps> = ({
    edit = true,
    name = false,
    input = false,
    gender = false,
    options,
    isDropdownOpen,
    onPress,
    onselect,
    date = false,
    onDateChange,
    title,
    placeholder,
    onChangeText,
    value
}) => {


    return (
        <View>
            {edit ? (
                <>
                    {name && (
                        <View style={styles.sheet}>
                            <CustomText textStyle={[styles.text, { paddingVertical: 15, paddingLeft: 20 }]} text={title} />
                        </View>
                    )}
                </>
            ) : (
                <>
                    {input && (
                        <TextInput
                            onChangeText={onChangeText}
                            value={value}
                            placeholder={placeholder}

                            style={[styles.sheet, { color: Colors.gray, borderWidth: 1, borderColor: Colors.lightgray, paddingLeft: 20, }]}
                        />
                    )}
                    {date && (
                        <CustomDatePicker
                            Datepickerstyle={[styles.sheet, { borderWidth: 1, borderColor: Colors.lightgray }]}
                            placeholder='Date of Birth'
                            onDateChange={onDateChange}
                        />
                    )}
                    {gender && (
                        <Dropdown
                            dropdownstyle={[styles.sheet, { borderWidth: 1, borderColor: Colors.lightgray }]}
                            options={options}
                            isOpen={isDropdownOpen}
                            onPress={onPress}
                            onSelect={onselect}
                        />
                    )}

                </>
            )}
        </View>
    )
}

export default Editprofilecomponent

const styles = StyleSheet.create({
    sheet: {
        height: 50,
        backgroundColor: Colors.white,
        borderRadius: 8,
        marginTop: 15,
    },
    text: {
        color: Colors.gray,
    },
    biostyle: {
        padding: 16,
        height: 84,
        backgroundColor: Colors.white
    }
})