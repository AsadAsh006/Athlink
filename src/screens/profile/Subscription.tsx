import { Image, StatusBar, StyleSheet, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AppStyle, Colors } from '@scr/theme'
import { AppBar, CustomButton, CustomPlans, } from '@scr/component'
import images from '@scr/assets/images'
import { AppStrings } from '@scr/constants'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from 'react-native-screens/lib/typescript/native-stack/types'
import { RootStackParamList } from '@scr/constants/AppStrings'
import { Monthlyfeatures, Yearlyfeatures } from '@scr/data/Dummydata'


const Subscription = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const [selectdplans, setselectdplans] = useState<string | null>(null);

    const handlePlanSelect = (planName: string) => {
        setselectdplans(planName);
        // console.log(planName)

    };

    return (
        <View style={styles.mainview}>
            <StatusBar backgroundColor={Colors.blue} translucent={true} barStyle={'light-content'} />
            <SafeAreaView style={styles.mainview}>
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
                <View style={{ ...AppStyle.Padding.p10, flex: 0.65 }}>
                    <CustomPlans
                        features={Monthlyfeatures}
                        planName='Monthly'
                        planDescription='Premium Subscription'
                        planPrice='39$/m'
                        isActive={selectdplans === 'Monthly'}
                        onSelect={() => handlePlanSelect('Monthly')}

                    />
                    <CustomPlans
                        features={Yearlyfeatures}
                        planName='Yearly'
                        planDescription='Premium Subscription'
                        planPrice='1500$/y'
                        isActive={selectdplans === 'Yearly'}
                        onSelect={() => handlePlanSelect('Yearly')}

                    />

                </View>
                <View style={{ flex: 0.10, justifyContent: 'flex-end', padding: 10 }}>
                    <CustomButton
                        title='Get Premium Subscription'
                        disabled={!selectdplans}
                        onPress={() => { navigation.navigate(AppStrings.Profilestack, { screen: AppStrings.Subscirptionthanksscreen }) }}
                    />
                </View>
            </SafeAreaView>

        </View>
    )
}

export default Subscription

const styles = StyleSheet.create({
    mainview: {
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
        borderRadius: 8.5,
        width: '80%',
        ...AppStyle.FlexBox.selfCenter,
        bottom: 5
    }

})