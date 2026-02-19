import { Image, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AppStyle, Colors } from '@scr/theme'
import { AppBar, CustomButton, CustomText } from '@scr/component'
import { AppStrings } from '@scr/constants'

import images from '@scr/assets/images'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from '@scr/constants/AppStrings'

const Thanksforsubscription = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    return (
        <SafeAreaView style={styles.mainview}>
            <StatusBar backgroundColor={Colors.transparent} barStyle={'dark-content'} />
            {/* upperview */}
            <View style={styles.upperview}>
                <AppBar showBack={true} title={AppStrings.Subscription} />
                <View style={styles.logoview}>
                    <Image source={images.Athlinklogo} style={styles.logo} />
                </View>
                <View style={styles.Thanksimageview}>
                    <Image source={images.Thankssubscription} style={styles.thnaksimage} resizeMode='contain' />
                </View>
            </View>

            {/* pucrchansig text */}
            <View style={styles.textview}>
                <CustomText text={AppStrings.Thankyouforpurchasing} textStyle={styles.titletext} />
                <CustomText text={AppStrings.Weappreciateyoursupport} textStyle={styles.subtitletext} />
            </View>

            <View style={styles.buttonview}>
                <CustomButton title={AppStrings.GOTOHOME} onPress={() => { navigation.navigate(AppStrings.Profilestack, { screen: AppStrings.Settingsscreen }) }} />
            </View>
        </SafeAreaView>
    )
}

export default Thanksforsubscription

const styles = StyleSheet.create({
    mainview: {
        ...AppStyle.FlexBox.flex1,
        ...AppStyle.Padding.p10,
    },
    upperview: {
        ...AppStyle.FlexBox.flex060,
    },
    logoview: {
        ...AppStyle.Margins.mt80,
        ...AppStyle.FlexBox.center,
    },
    logo: {
        height: 60,
        width: 100,
    },
    Thanksimageview: {
        ...AppStyle.FlexBox.center, marginTop: 50
    },
    thnaksimage: {
        height: 257,
        width: '100%',
    },
    textview: {
        ...AppStyle.FlexBox.center,
        ...AppStyle.FlexBox.flex025,
        ...AppStyle.FlexBox.justifyend,
    },
    titletext: {
        ...AppStyle.Fonts.textcenter,
        ...AppStyle.Fonts.f16
    },
    subtitletext: {
        ...AppStyle.Fonts.textcenter,
        ...AppStyle.Margins.mv10
    },
    buttonview: {
        ...AppStyle.FlexBox.flex015,
        ...AppStyle.FlexBox.justifyend,
    }
})