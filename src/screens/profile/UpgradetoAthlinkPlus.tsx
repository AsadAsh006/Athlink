import { Image, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AppStyle, Colors } from '@scr/theme'
import { AppBar, CustomButton, CustomCheckbox, CustomPlans, CustomText } from '@scr/component'
import images from '@scr/assets/images'
import { premiumplans } from '@scr/data/Dummydata'


const UpgradetoAthlinkPlus = () => {
    const [monthly, setmonthly] = useState(false);
    const [yearly, setyearly] = useState(false);




    const monthlycheck = () => {
        setmonthly((prev) => !prev);
        setyearly(false);
    };
    const yearlycheck = () => {
        setyearly((prev) => !prev);
        setmonthly(false);
    };
    return (
        <SafeAreaView style={styles.main}>
            <View style={styles.upperview}>
                <AppBar
                    showBack={true}
                    title='Subscription'
                />
                <View style={styles.logoview}>
                    <Image source={images.Athlinklogo} style={styles.logo} />
                </View>
            </View>
            <View style={styles.middleview}>
                <CustomPlans
                    features={premiumplans}
                    planDescription='Subscription Plans'
                    planName='Premium'
                />

                <View style={styles.palnsview}>
                    <CustomCheckbox
                        label='Monthly $30 per Month'
                        onPress={monthlycheck}
                        checked={monthly}
                    />
                </View>
                <View style={styles.palnsview}>
                    <CustomCheckbox
                        label='Annual $300 per Year (Save $60!)'
                        onPress={yearlycheck}
                        checked={yearly}
                    />
                </View>

            </View>

            <View style={styles.endview}>

                <CustomButton
                    title='Get Premium Subscription'
                    onPress={() => { }}
                />
            </View>
        </SafeAreaView>
    )
}

export default UpgradetoAthlinkPlus

const styles = StyleSheet.create({
    main: {
        ...AppStyle.Padding.p20, flex: 1
    },
    upperview: {
        flex: 0.20
    },
    middleview: {
        flex: 0.60
    },
    endview: {
        flex: 0.20,
        ...AppStyle.FlexBox.justifyend
    },

    logoview: {
        ...AppStyle.Margins.mv30,
        ...AppStyle.FlexBox.center,
    },
    logo: {

        height: 60,
        width: 100,

    },
    palnsview: {
        backgroundColor: Colors.white,
        ...AppStyle.Padding.p10,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.lightgray,
        marginTop: 10
    }
})