import { StyleSheet, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { CountryPicker, CustomButton, CustomDatePicker, CustomInputFiled, Dropdown, WelcomeSection } from '@scr/component'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from 'react-native-screens/lib/typescript/native-stack/types'
import AppStrings, { RootStackParamList } from '../../constants/AppStrings'
import { Genderoptions, languageoptions } from '@scr/data/Dummydata'
import { AppStyle } from '@scr/theme'

const PersonalDetails = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const [selectlanguage, setselectlanguage] = useState(false);
    const [selectgender, setselcetgender] = useState(false);


    const handleSelectlanguage = (label: string) => {
        setselectlanguage(false)
        // console.log('Selected label:', label);
    };
    const handleSelectgender = (label: string) => {
        setselcetgender(false)
        // console.log('Selected label:', label);
    };

    const handleCountrySelect = (country: string) => {
        console.log('Selected Country:', country);
    };
    const handleDateChange = (date: string) => {
        console.log('Selected date:', date);
    };
    return (
        <SafeAreaView style={{ ...AppStyle.FlexBox.flex1, ...AppStyle.Padding.p20 }}>
            <KeyboardAwareScrollView>
                <WelcomeSection
                    welcomeText={AppStrings.PersonalDetails}
                    normaltext={AppStrings.EnterYourPersonalDetails}

                />
                <CountryPicker onChange={handleCountrySelect} />
                <View style={{ marginVertical: 10 }}>
                    <Dropdown
                        onPress={() => { setselcetgender(false), setselectlanguage(!selectlanguage) }}
                        isOpen={selectlanguage}
                        onSelect={handleSelectlanguage} options={languageoptions} placeholder={AppStrings.SelectLanguage} />
                </View>
                {/* <CustomDatePicker placeholder={AppStrings.calendardate} onDateChange={handleDateChange} /> */}

                <CustomDatePicker onDateChange={handleDateChange} />
                <View style={{ marginVertical: 10 }}>
                    <CustomInputFiled
                        placeholder={AppStrings.PostalCode}
                        keyBoardType='numeric'
                    />
                    <Dropdown
                        onPress={() => { setselectlanguage(false), setselcetgender(!selectgender) }}
                        isOpen={selectgender}
                        onSelect={handleSelectgender} options={Genderoptions} placeholder={AppStrings.Gender} />
                </View>
                <CustomInputFiled
                    placeholder={AppStrings.Location}
                    containerStyle={{ height: 82 }}
                />
                <CustomButton
                    onPress={() => {
                        navigation.navigate(AppStrings.Promptscreen)
                    }}
                    title={AppStrings.Next}
                />

            </KeyboardAwareScrollView>

        </SafeAreaView>
    )
}

export default PersonalDetails

const styles = StyleSheet.create({})