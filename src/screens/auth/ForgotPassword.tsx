import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { CustomButton, CustomInputFiled, WelcomeSection } from '../../component'
import { AppStrings } from '../../constants'
import { AppStyle } from '../../theme'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from 'react-native-screens/lib/typescript/native-stack/types'
import { RootStackParamList } from '../../constants/AppStrings'

const ForgotPassword = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    return (
        <SafeAreaView style={styles.main}>
            <WelcomeSection
                welcomeText={AppStrings.ForgotPasswordd}
                normaltext={AppStrings.Enteryourregisteredemail}
                showBackArrow={true}
            />
            <CustomInputFiled
                placeholder={AppStrings.Enteremail}
                containerStyle={styles.buttonstyle}
            />
            <CustomButton
                onPress={() => {
                    navigation.navigate(AppStrings.Otpforgotpassword)
                }}
                title={AppStrings.Send}
            />

        </SafeAreaView>
    )
}

export default ForgotPassword

const styles = StyleSheet.create({
    main: {
        ...AppStyle.FlexBox.flex1,
        ...AppStyle.Padding.p20,
    },
    buttonstyle: {
        ...AppStyle.Margins.mt20
    }
})