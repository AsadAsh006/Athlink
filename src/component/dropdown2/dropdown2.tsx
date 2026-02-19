// import {
//     View,
//     Text,
//     TouchableOpacity,
//     StyleSheet,
//     FlatList,
//     Modal,
//     TouchableWithoutFeedback,
//     Platform,
// } from "react-native";
// import React, { useCallback, useRef, useState } from "react";
// import AntDesign from 'react-native-vector-icons/AntDesign'


// type OptionItem = {
//     value: string;
//     label: string;
// };

// interface DropDownProps {
//     data: OptionItem[];
//     onChange: (item: OptionItem) => void;
//     placeholder: string;
// }

// export default function Dropdown2({
//     data,
//     onChange,
//     placeholder,
// }: DropDownProps) {
//     const [expanded, setExpanded] = useState(false);

//     const toggleExpanded = useCallback(() => setExpanded(!expanded), [expanded]);

//     const [value, setValue] = useState("");

//     const buttonRef = useRef<View>(null);

//     const [top, setTop] = useState(0);

//     const onSelect = useCallback((item: OptionItem) => {
//         onChange(item);
//         setValue(item.label);
//         setExpanded(false);
//     }, []);
//     return (
//         <View
//             ref={buttonRef}
//             onLayout={(event) => {
//                 const layout = event.nativeEvent.layout;
//                 const topOffset = layout.y;
//                 const heightOfComponent = layout.height;

//                 const finalValue =
//                     topOffset + heightOfComponent + (Platform.OS === "android" ? -32 : 3);

//                 setTop(finalValue);
//             }}
//         >
//             <TouchableOpacity
//                 style={styles.button}
//                 activeOpacity={0.8}
//                 onPress={toggleExpanded}
//             >
//                 <Text style={styles.text}>{value || placeholder}</Text>
//                 <AntDesign name={expanded ? "caretup" : "caretdown"} />
//             </TouchableOpacity>
//             {expanded ? (
//                 <Modal visible={expanded} transparent>
//                     <TouchableWithoutFeedback onPress={() => setExpanded(false)}>
//                         <View style={styles.backdrop}>
//                             <View
//                                 style={[
//                                     styles.options,
//                                     {

//                                     },
//                                 ]}
//                             >
//                                 <FlatList
//                                     keyExtractor={(item) => item.value}
//                                     data={data}
//                                     renderItem={({ item }) => (
//                                         <TouchableOpacity
//                                             activeOpacity={0.8}
//                                             style={styles.optionItem}
//                                             onPress={() => onSelect(item)}
//                                         >
//                                             <Text>{item.label}</Text>
//                                         </TouchableOpacity>
//                                     )}
//                                     ItemSeparatorComponent={() => (
//                                         <View style={styles.separator} />
//                                     )}
//                                 />
//                             </View>
//                         </View>
//                     </TouchableWithoutFeedback>
//                 </Modal>
//             ) : null}
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     backdrop: {
//         // backgroundColor: 'black',
//         padding: 20,
//         justifyContent: "center",
//         alignItems: "center",
//         flex: 1,
//     },
//     optionItem: {
//         height: 40,
//         justifyContent: "center",
//     },
//     separator: {
//         height: 4,
//     },
//     options: {
//         position: "absolute",
//         // top: 53,
//         color: 'black',
//         backgroundColor: "white",
//         width: "100%",
//         padding: 10,
//         borderRadius: 6,
//         maxHeight: 250,
//     },
//     text: {
//         fontSize: 15,
//         opacity: 0.8,
//     },
//     button: {
//         height: 50,
//         justifyContent: "space-between",
//         backgroundColor: "#fff",
//         flexDirection: "row",
//         width: "100%",
//         alignItems: "center",
//         paddingHorizontal: 15,
//         borderRadius: 8,
//     },
// });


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
    onSelect: (value: string,) => void; // Accept two arguments
    placeholder?: string;
    isOpen: boolean;
    onPress: () => void;
    dropdownstyle?: object;
}

const Dropdown2: React.FC<DropdownProps> = ({ options, onSelect, placeholder = 'Select an option', isOpen, onPress, dropdownstyle }) => {
    const [selectedOption, setSelectedOption] = useState<Option | null>(null);


    const handleSelect = (option: Option) => {
        setSelectedOption(option);
        onSelect(option.value);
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

export default Dropdown2;
