import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AppStyle, Colors } from '@scr/theme'
import { AppBar, CustomInputFiled, CustomText } from '@scr/component'
import { selectlanguageprops, Selectlanguages } from '@scr/data/Dummydata'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'



const Selectlanguage = () => {
    const [selectedlanguage, setselectedlanguage] = useState<string | null>(null);
    const [searchQuery, setsearchQuery] = useState<string>('');

    const handleLanguageSelect = (code: string) => {
        setselectedlanguage(code);
        setsearchQuery(''); // Clear the search query upon selection
    };


    const filteredlanguage = Selectlanguages.filter((languag) =>
        languag.label.toLocaleLowerCase().includes(searchQuery.toLowerCase())
    );
    // Include selected language if it's not already in the filtered list
    const sortedLanguages = selectedlanguage
        ? [
            Selectlanguages.find(lang => lang.code === selectedlanguage)!, // Selected language at the top
            ...filteredlanguage.filter(lang => lang.code !== selectedlanguage), // Filter out selected from the rest
        ]
        : filteredlanguage;




    return (
        <SafeAreaView style={{ ...AppStyle.FlexBox.flex1, ...AppStyle.Padding.p10 }}>
            <AppBar showBack={true} title='Language' containerStyle={{ marginVertical: 10 }} />

            <CustomInputFiled
                containerStyle={styles.Searchinput}
                placeholder='Search languages...'
                value={searchQuery}
                onChangeText={setsearchQuery}
            />


            {sortedLanguages.length === 0 ? (
                <View style={styles.noDataContainer}>
                    <Text style={styles.noDataText}>Languages are not available</Text>
                </View>
            ) : (
                sortedLanguages.map((language: selectlanguageprops | undefined) => (
                    language ? (
                        <TouchableOpacity
                            key={language.label}
                            style={[
                                styles.languageOption,
                                selectedlanguage === language.label && styles.selectedOption,
                            ]}
                            onPress={() => handleLanguageSelect(language.label)}
                        >
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                <CustomText textStyle={styles.languageText} text={language.label} />
                                {selectedlanguage === language.label && (
                                    <Icon name="checkbox-marked" size={25} color="red" />
                                )}
                            </View>
                        </TouchableOpacity>
                    ) : null
                ))
            )}

        </SafeAreaView>
    )
}

export default Selectlanguage

const styles = StyleSheet.create({
    Searchinput: {
        marginTop: 20,
        backgroundColor: Colors.white,
        borderRadius: 12,
        borderWidth: 0,
        height: 50
    },
    languageOption: {
        padding: 15,
        marginVertical: 5,
        backgroundColor: Colors.white,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: Colors.lightgray,

    },
    selectedOption: {
        borderColor: Colors.red,
        borderRadius: 8,
        borderWidth: 1,

    },

    languageText: {
        ...AppStyle.Fonts.f15,
    },
    noDataContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    noDataText: {
        fontSize: 18,
        color: Colors.gray,
        textAlign: 'center',
    },
})