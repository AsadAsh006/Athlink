import { Colors } from '@scr/theme';
import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Image,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface Option {
    label: string;
    value: string;
    icon?: any; // Add an optional icon property for images
}

interface DropdownProps {
    options: Option[];
    onSelect: (value: string, label: string) => void; // Accept two arguments
    placeholder?: string;
    isOpen: boolean;
    onPress: () => void;
    dropdownstyle?: object;
}

const Dropdown: React.FC<DropdownProps> = ({ options, onSelect, placeholder = 'Select an option', isOpen, onPress, dropdownstyle }) => {
    const [selectedOption, setSelectedOption] = useState<Option | null>(null);


    const handleSelect = (option: Option) => {
        setSelectedOption(option);
        onSelect(option.label, option.value);
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={[styles.inputContainer, dropdownstyle]}
                onPress={onPress}
            >
                <Text style={styles.selectedText}>
                    {selectedOption ? selectedOption.label : placeholder}
                </Text>
                <Ionicons name='chevron-down' color={Colors.gray} size={18} />
            </TouchableOpacity>

            {
                isOpen && (
                    <View style={styles.optionsContainer}>
                        <ScrollView style={styles.scrollView}>
                            {options.map((option) => (
                                <TouchableOpacity key={option.value} onPress={() => handleSelect(option)} style={styles.optionContainer}>
                                    {option.icon && <Image source={option.icon} style={styles.icon} />}
                                    <Text style={styles.optionText}>{option.label}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>
                )
            }
        </View >
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'relative',
    },
    inputContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: 50,
        paddingHorizontal: 23,
        borderColor: Colors.lightgray,
        borderWidth: 1,
        borderRadius: 5,
    },
    selectedText: {
        fontSize: 16,
        color: Colors.gray,
    },
    optionsContainer: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.8,
        shadowRadius: 2,
        elevation: 5,
        borderRadius: 5,
        marginTop: 10,
        marginHorizontal: 5,
        backgroundColor: Colors.lightgray,
        maxHeight: 200,
        overflow: 'hidden',
        position: 'absolute',
        top: 50,
        width: '100%',
        zIndex: 1,
    },
    scrollView: {
        maxHeight: 200,
    },
    optionContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
    },
    optionText: {
        paddingLeft: 10,
        fontSize: 16,
        color: Colors.black,
    },
    icon: {
        width: 20,
        height: 20,
    },
});

export default Dropdown;
