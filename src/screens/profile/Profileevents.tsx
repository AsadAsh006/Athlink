import { Image, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AppStyle, Colors } from '@scr/theme'
import { AppBar } from '@scr/component'
import { AppStrings } from '@scr/constants'
import images from '@scr/assets/images'

const Profileevents = () => {
    return (
        <View style={{ flex: 1 }}>
            <SafeAreaView style={styles.main}>
                <StatusBar backgroundColor={Colors.blue} translucent={true} barStyle={'light-content'} />
                <View style={styles.upperview}>
                    <AppBar
                        showBack={true}
                        title={AppStrings.Subscription}
                        titleStyle={{ color: Colors.white }}
                        iconStyle={{ tintColor: Colors.white }}
                    />
                    <View style={styles.logoview}>
                        <Image source={images.whitelogoathlink} style={styles.logo} />
                    </View>
                </View>
                <View style={styles.redline}></View>

            </SafeAreaView>
        </View>
    )
}

export default Profileevents

const styles = StyleSheet.create({
    main: {
        flex: 1,
    },
    upperview: {
        backgroundColor: Colors.blue,
        flex: 0.25,
        ...AppStyle.Padding.p10,
    },
    logoview: {
        ...AppStyle.Margins.mv30,
        ...AppStyle.FlexBox.center,

    },
    logo: {

        height: 60,
        width: 100,

    },
    redline: {
        backgroundColor: Colors.ButtonColor,
        height: 8,
        width: '100%',
        bottom: 5
    }
})