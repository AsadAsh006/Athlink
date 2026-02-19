import { StyleSheet, } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { CustomButton, CustomInputFiled, WelcomeSection } from '@scr/component'

import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from 'react-native-screens/lib/typescript/native-stack/types'
import AppStrings, { RootStackParamList } from '@scr/constants/AppStrings'
import { AppStyle } from '@scr/theme'

const ResetPassword = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    return (
        <SafeAreaView style={styles.main}>
            <WelcomeSection
                welcomeText={AppStrings.ResetPassword}
                normaltext={AppStrings.Enteryournewpasswordandconfirmpassword}
                showBackArrow={true}
            />
            <CustomInputFiled
                placeholder={AppStrings.Enterpassword}
                containerStyle={styles.buttonstyle}

            />
            <CustomInputFiled
                placeholder={AppStrings.Enterconfirmpassword}

            />
            <CustomButton
                onPress={() => {
                    navigation.navigate(AppStrings.Loginscreen)
                }}
                title={AppStrings.Confirm}
            />

        </SafeAreaView>
    )
}

export default ResetPassword

const styles = StyleSheet.create({
    main: {
        ...AppStyle.FlexBox.flex1,
        ...AppStyle.Padding.p20,
    },
    buttonstyle: {
        ...AppStyle.Margins.mt20
    }
})