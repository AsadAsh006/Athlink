import { Image, StyleSheet, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AppStyle, Colors } from '@scr/theme'
import { CustomText, SegmentedControl } from '@scr/component'
import { About, Achievements } from '@scr/screens/profile'
import { AppStrings } from '@scr/constants'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from 'react-native-screens/lib/typescript/native-stack/types'
import { RootStackParamList } from '@scr/constants/AppStrings'
import images from '@scr/assets/images'

const Profilescreen = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    const [selectedOption, setSelectedOption] = useState('About'); // Initial selected option
    const options = ['About', 'Achievements',];


    return (
        <SafeAreaView style={styles.main}>
            <View style={{ flex: 0.18 }}>
                <View style={styles.Appbar}>
                    <TouchableOpacity onPress={() => navigation.navigate(AppStrings.Profilestack, { screen: AppStrings.Settingsscreen })}>
                        <Image
                            source={images.Profilemenu}
                            style={styles.profilemenuimage}
                        />
                    </TouchableOpacity>
                    <CustomText text={AppStrings.Profile}
                        textStyle={styles.profiletext}
                    />
                    <TouchableOpacity onPress={() => navigation.navigate(AppStrings.Profilestack, { screen: AppStrings.Notifiactionscreen })} >
                        <Image
                            source={images.NotificationBell}
                            style={styles.notificationbell}
                        />
                    </TouchableOpacity>
                </View>
                <View style={styles.profilesection}>

                    <View style={styles.profileimageview}>
                        <Image
                            source={images.Profileimage}
                            style={styles.profileimage}
                        />
                        <View style={styles.usernameview}>
                            <CustomText text='Jhon C. '
                                textStyle={styles.username}
                            />
                            <Image
                                source={images.Premiumicon}
                                style={styles.tickimage}
                            />
                        </View>
                        <CustomText text='@jhon_c43'
                            textStyle={styles.name}

                        />

                    </View>

                </View>
            </View>
            <View style={styles.segmnetedview}>
                <SegmentedControl
                    options={options}
                    selectedOption={selectedOption}
                    onOptionPress={setSelectedOption} // Update selected option
                />

                {selectedOption === options[0] &&

                    <About />

                }

                {selectedOption === options[1] &&

                    <Achievements />

                }

            </View>

        </SafeAreaView>
    )
}

export default Profilescreen

const styles = StyleSheet.create({
    main: {
        flex: 1,
        ...AppStyle.Padding.p20,
    },
    Appbar: {
        ...AppStyle.FlexBox.rowspacebetweenalignscenter,
    },
    profilemenuimage: {
        height: 27, width: 27
    },
    profiletext: {
        ...AppStyle.Fonts.f16
    },
    notificationbell: {
        height: 29,
        width: 26
    },
    profilesection: {
        ...AppStyle.FlexBox.center
    },
    profileimageview: {
        height: 76,
        width: 76,
        borderRadius: 80,
        borderWidth: 1,
        borderColor: Colors.lightgray,
        ...AppStyle.Margins.mt10
    },
    profileimage: {
        height: 74,
        width: 74,
        borderRadius: 100
    },
    usernameview: {
        ...AppStyle.FlexBox.rowaligncenter
    },
    username: {
        ...AppStyle.Fonts.f18
    },
    tickimage: {
        height: 15, width: 15
    },
    name: {
        color: Colors.gray
    },
    segmnetedview: {
        ...AppStyle.Margins.mt60,
        flex: 0.82
    }
})