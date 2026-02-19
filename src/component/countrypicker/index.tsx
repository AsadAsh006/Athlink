import { Colors } from '@scr/theme';
import React, { useState, memo } from 'react';
import {
    View,
    Text,
    Modal,
    FlatList,
    TextInput,
    StyleSheet,
    TouchableWithoutFeedback,
} from 'react-native';
import CustomInputFiled from '../inputfeild';
import { countries } from '@scr/data/Dummydata';

type Country = {
    code: string;
    name: string;
    callingCode: string;
    flag: string;
};

interface CountryItemProps {
    item: Country;
    onSelect: (country: Country) => void;
}

// Memoized country item component
const CountryItem: React.FC<CountryItemProps> = memo(({ item, onSelect }) => (
    <TouchableWithoutFeedback onPress={() => onSelect(item)}>
        <View style={styles.countryItem}>
            <Text style={styles.countryText}>{item.flag}    {item.name} ({item.callingCode})</Text>
        </View>
    </TouchableWithoutFeedback>
));

const CountryPicker: React.FC<{ onChange: (value: string) => void }> = ({ onChange }) => {
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState(countries[183]);
    const [number, setNumber] = useState('');
    const [searchQuery, setsearchQuery] = useState('');

    const handleSelect = (country: any) => {
        setSelectedCountry(country);
        setNumber(''); // Clear number on country select
        setModalVisible(false);
    };

    const handleNumberChange = (value: string) => {
        setNumber(value);
        if (selectedCountry) {
            onChange(`${selectedCountry.callingCode} ${value}`);
        }
    };
    const filteredcountries = countries.filter(country =>
        country.name.toLocaleLowerCase().includes(searchQuery.toLocaleLowerCase())
    );

    return (
        <View>
            <TouchableWithoutFeedback onPress={() => setModalVisible(true)}>
                <View style={styles.inputContainer}>
                    <Text style={styles.countryInfo}>
                        {selectedCountry.flag}  {selectedCountry.callingCode}
                    </Text>
                    <Text style={{ color: 'black' }}>|</Text>
                    <TextInput
                        style={styles.numberInput}
                        placeholder="XXXXXXXXXXX"
                        placeholderTextColor={Colors.gray}
                        keyboardType="phone-pad"
                        value={number}
                        onChangeText={handleNumberChange}
                    />
                </View>
            </TouchableWithoutFeedback>

            <Modal
                transparent={false}
                visible={modalVisible}
                animationType="slide"
            >
                <View style={styles.modalContainer}>
                    <CustomInputFiled
                        placeholder='Search Your Country'
                        value={searchQuery}
                        onChangeText={setsearchQuery}
                    />
                    <FlatList
                        data={filteredcountries}
                        keyExtractor={(item) => item.code}
                        renderItem={({ item }) => (
                            <CountryItem item={item} onSelect={handleSelect} />
                        )}
                    />
                    <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
                        <View style={styles.closeButton}>
                            <Text style={styles.closeButtonText}>Close</Text>
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        borderRadius: 20,
        justifyContent: 'center',
        // backgroundColor: 'rgba(0, 0, 0, 0.5)',
        padding: 20,
    },
    countryItem: {
        padding: 15,
        backgroundColor: Colors.blue,
        marginVertical: 5,
        borderRadius: 5,
    },
    countryText: {
        color: Colors.white,
        fontSize: 16,
    },
    closeButton: {
        padding: 15,
        backgroundColor: Colors.ButtonColor,
        borderRadius: 5,
        alignItems: 'center',
        marginTop: 20,
    },
    closeButtonText: {
        color: '#fff',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        marginTop: 10,
        height: 50,
        borderColor: Colors.lightgray,
        borderRadius: 5,
    },
    countryInfo: {
        fontSize: 16,
        color: Colors.black,
        marginHorizontal: 10,
    },
    numberInput: {
        flex: 1,
        height: 50,
        borderColor: 'lightgray',
        color: 'black',
        paddingLeft: 15,
    },
});

export default CountryPicker;

