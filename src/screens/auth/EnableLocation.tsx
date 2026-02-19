import { Image, StyleSheet, View } from 'react-native'
import React from 'react'
import { CustomButton, CustomText, WelcomeSection } from '../../component'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AppStyle, Colors } from '../../theme'
import { AppStrings } from '../../constants'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from 'react-native-screens/lib/typescript/native-stack/types'
import { RootStackParamList } from '../../constants/AppStrings'
import images from '@scr/assets/images'

const EnableLocation = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    return (
        <SafeAreaView style={styles.main}>
            <View style={styles.logoview}>
                <WelcomeSection
                    welcomeText=''
                />
            </View>
            <View style={styles.imageview}>
                <Image
                    source={images.Enablelocation}
                    style={styles.image}
                    resizeMode='center'
                />
            </View>
            <View style={styles.locationview}>
                <CustomText
                    text={AppStrings.Location}
                    textStyle={styles.locationtext}
                />
                <CustomText
                    text={AppStrings.EnableyourLocation}
                    textStyle={styles.subtext}

                />
            </View>
            <View style={styles.locationbutton}>
                <CustomButton
                    onPress={() => {
                        navigation.navigate(AppStrings.PersonalDetailscreen)
                    }}
                    title={AppStrings.EnableLocation}
                />
            </View>


        </SafeAreaView>
    )
}

export default EnableLocation

const styles = StyleSheet.create({
    main: {
        ...AppStyle.FlexBox.flex1, ...AppStyle.Padding.p20
    },
    logoview: {
        ...AppStyle.FlexBox.flex025
    },
    imageview: {
        ...AppStyle.FlexBox.flex030,
        ...AppStyle.FlexBox.center
    },
    image: {
        height: '90%', width: '80%'
    },
    locationview: {
        ...AppStyle.FlexBox.flex025,
        ...AppStyle.FlexBox.justifyendaligncenter
    },
    locationtext: {
        color: Colors.black2, ...AppStyle.Fonts.f24w600
    },
    subtext: {
        ...AppStyle.Fonts.textcenter
    },
    locationbutton: {
        ...AppStyle.FlexBox.flex020,
        ...AppStyle.FlexBox.justifyend
    }
})