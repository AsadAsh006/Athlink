import React, { useState } from 'react';
import {
    View,
    Text,
    Modal,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    ViewStyle,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Dropdown from '../dropdown';
import { Colors } from '@scr/theme';
import Dropdown2 from '../dropdown2/dropdown2';


interface CustomDatePickerProps {
    onDateChange: (date: string) => void;
    placeholder?: string;
    Datepickerstyle?: ViewStyle;
}

const formatDate = (date: Date): string => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
};

const CustomDatePicker: React.FC<CustomDatePickerProps> = ({ onDateChange, placeholder = 'Select Date', Datepickerstyle }) => {
    const [date, setDate] = useState<string>('');
    const [modalVisible, setModalVisible] = useState<boolean>(false);
    const [currentDate, setCurrentDate] = useState<Date>(new Date());
    const [selectedDate, setSelectedDate] = useState<string>('');
    const [isMontPickerOpen, setIsMonthPickerOpen] = useState(false)
    const [isYearPickerOpen, setIsYearPickerOpen] = useState(false)

    const handleDateSelect = (day: Date) => {
        const formattedDate = formatDate(day);
        setDate(formattedDate);
        setSelectedDate(formattedDate);
        if (onDateChange) {
            onDateChange(formattedDate);
        }

        setModalVisible(false);
    };

    const changeMonth = (direction: number) => {
        const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1);
        setCurrentDate(newDate);
    };

    const months = Array.from({ length: 12 }, (v, i) => ({
        label: new Date(0, i).toLocaleString('default', { month: 'long' }),
        value: (i + 1).toString(),
    }));

    const years = Array.from({ length: 35 }, (v, i) => ({
        label: (1990 + i).toString(),
        value: (1990 + i).toString(),
    }));

    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
        <View>
            <TouchableOpacity style={[styles.dateButton, Datepickerstyle]} onPress={() => setModalVisible(true)}>
                <Text style={styles.dateText}>{date || placeholder}</Text>
                <Ionicons name='calendar-outline' color={Colors.gray} size={22} />
            </TouchableOpacity>

            <Modal transparent={true} visible={modalVisible} animationType="fade">
                <TouchableOpacity
                    style={styles.modalContainer}
                    activeOpacity={1}
                    onPress={() => setModalVisible(false)}
                >
                    <TouchableOpacity
                        style={styles.datePickerContainer}
                        activeOpacity={1}
                        onPress={() => { }}
                    >
                        <Text style={styles.headerText}>
                            {currentDate.toLocaleString('default', { month: 'long' })} {currentDate.getFullYear()}
                        </Text>
                        <View style={styles.navigation}>
                            <TouchableOpacity onPress={() => changeMonth(-1)}>
                                <Ionicons name='caret-back' color={Colors.lightgray} size={20} />
                            </TouchableOpacity>
                            <View style={styles.dropdownContainer}>
                                <Dropdown2
                                    options={months}
                                    onPress={() => { setIsYearPickerOpen(false), setIsMonthPickerOpen(!isMontPickerOpen) }}
                                    isOpen={isMontPickerOpen}
                                    onSelect={(value) => {
                                        const month = parseInt(value) - 2;
                                        setCurrentDate(new Date(currentDate.getFullYear(), month, 1));
                                        setIsMonthPickerOpen(!isMontPickerOpen)
                                    }}
                                    placeholder={months[currentDate.getMonth()].label}
                                />
                                <View style={{ width: 10 }}></View>
                                <Dropdown
                                    options={years}
                                    onPress={() => { setIsMonthPickerOpen(false), setIsYearPickerOpen(!isYearPickerOpen) }}
                                    isOpen={isYearPickerOpen}
                                    onSelect={(value) => {
                                        const year = parseInt(value);
                                        setCurrentDate(new Date(year, currentDate.getMonth(), 1));
                                        setIsYearPickerOpen(!isYearPickerOpen)

                                    }}
                                    placeholder={currentDate.getFullYear().toString()}
                                />
                            </View>
                            <TouchableOpacity onPress={() => changeMonth(1)}>
                                <Ionicons name='caret-forward-outline' color={Colors.lightgray} size={20} />
                            </TouchableOpacity>
                        </View>



                        <View style={styles.dayNamesContainer}>
                            {dayNames.map((day, index) => (
                                <Text key={index} style={styles.dayNameText}>{day}</Text>
                            ))}
                        </View>

                        <View style={styles.daysContainer}>
                            {Array.from({ length: 31 }, (_, i) => {
                                const dayDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), i + 1);
                                return dayDate.getMonth() === currentDate.getMonth() ? (
                                    <TouchableOpacity
                                        key={i}
                                        onPress={() => handleDateSelect(dayDate)}
                                    >
                                        <Text style={[
                                            styles.dayText,
                                            selectedDate === formatDate(dayDate) && styles.selectedDay,
                                        ]}>
                                            {dayDate.getDate()}
                                        </Text>
                                    </TouchableOpacity>
                                ) : null;
                            })}
                        </View>

                        <View style={styles.buttonContainer}>
                            <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                                <Ionicons name='close-circle-outline' size={44} color='red' />
                            </TouchableOpacity>
                        </View>
                    </TouchableOpacity>
                </TouchableOpacity>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    dateButton: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 23,
        height: 50,
        borderColor: Colors.lightgray,
        borderWidth: 1,
        borderRadius: 5,
    },
    dateText: {
        fontSize: 16,
        color: Colors.gray,
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        // backgroundColor: 'rgba(0, 0, 0, 0.5)',
        padding: 20,
    },
    datePickerContainer: {
        backgroundColor: 'rgba(0, 0, 0, 0.9)',
        padding: 20,
        borderRadius: 10,
    },
    navigation: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 10,
    },
    headerText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'white',
        width: '100%',
        textAlign: 'center',
        marginVertical: 5
    },
    dropdownContainer: {
        flexDirection: 'row',

    },
    dayNamesContainer: {
        flexDirection: 'row',
        marginVertical: 10,
    },
    dayNameText: {
        flex: 1,
        textAlign: 'center',
        color: 'lightgray',
    },
    daysContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        width: '100%',
    },
    dayText: {
        fontSize: 16,
        color: 'white',
        height: 30,
        width: 30,
        textAlign: 'center',
        lineHeight: 30,
    },
    selectedDay: {
        backgroundColor: 'lightgray',
        color: 'black',
        height: 30,
        width: 30,
        textAlign: 'center',
        lineHeight: 30,
        borderRadius: 15,
    },
    buttonContainer: {
        marginTop: 20,
        alignItems: 'center',
    },
    cancelButton: {
        alignItems: 'center',
    },
});

export default CustomDatePicker;
