import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { CustomButton, CustomInputFiled, WelcomeSection } from '../../component'
import { AppStrings } from '../../constants'
import { AppStyle } from '../../theme'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from 'react-native-screens/lib/typescript/native-stack/types'
import { RootStackParamList } from '../../constants/AppStrings'

const CreateUserName = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    return (
        <SafeAreaView style={styles.mainconatiner}>
            <WelcomeSection
                welcomeText={AppStrings.ChooseUsername}
                normaltext={AppStrings.Enteryouruniqueusername}
            />

            <CustomInputFiled
                placeholder={AppStrings.Username}
                containerStyle={styles.inputconatiner}
            />

            <CustomButton
                onPress={() => {
                    navigation.navigate(AppStrings.Enablelocation)
                }}
                title={AppStrings.Next}
            />


        </SafeAreaView>
    )
}

export default CreateUserName

const styles = StyleSheet.create({
    mainconatiner: {
        ...AppStyle.Padding.p20,
    },
    inputconatiner: {
        ...AppStyle.Margins.mt30
    }
})