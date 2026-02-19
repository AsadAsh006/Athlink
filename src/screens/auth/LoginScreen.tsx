import { Image, StyleSheet, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { AppStyle, Colors } from '@scr/theme'
import { SafeAreaView } from 'react-native-safe-area-context'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { AppStrings } from '@scr/constants'
import { CustomButton, CustomInputFiled, CustomText, IconButton, WelcomeSection } from '@scr/component'
import { useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '@scr/constants/AppStrings'
import { NativeStackNavigationProp } from 'react-native-screens/lib/typescript/native-stack/types'
import images from '@scr/assets/images'


const LoginScreen: React.FC = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    return (



        <SafeAreaView style={styles.main}>
            <WelcomeSection
                welcomeText={AppStrings.Welcome}
                normaltext={AppStrings.hellothere}
            />
            <KeyboardAwareScrollView >
                <CustomInputFiled
                    placeholder={AppStrings.Enteremail}
                    keyBoardType='email-address'
                    containerStyle={styles.mailinput}
                />
                <CustomInputFiled
                    placeholder={AppStrings.Enterpassword}

                    secureEntryText={true}
                />
                <TouchableOpacity style={styles.forgotpassword} onPress={() => {
                    navigation.navigate(AppStrings.Forgotpasswordscreen)
                }}>
                    <CustomText
                        text={AppStrings.Forgotpassword}
                        textStyle={{ fontWeight: '500' }} />
                </TouchableOpacity>
                <CustomButton
                    onPress={() => {
                        navigation.navigate(AppStrings.Bottombar)
                    }}
                    title={AppStrings.Login}
                />
                <CustomButton
                    onPress={() => {
                        navigation.navigate(AppStrings.Registraionscreen)
                    }}
                    title={AppStrings.CreateAccount}
                    buttonStyle={styles.createaccountbutton}
                    textStyle={styles.createtext}
                />
                <View style={styles.orview}>
                    <Image source={images.or}
                        style={styles.orimage} />
                </View>

                <IconButton
                    iconSource={images.Googleicon}
                    title={AppStrings.SigninwithGoogle}
                    onPress={() => {
                        // throw new Error("This is testing error[[")


                    }}
                />
                <IconButton
                    iconSource={images.Facebookicon}
                    title={AppStrings.SigninwithFacebook}
                    onPress={() => { }}
                />
                <IconButton
                    iconSource={images.Appleicon}
                    title={AppStrings.SigninwithAppleID}
                    onPress={() => { }}
                />

            </KeyboardAwareScrollView >
        </SafeAreaView>

    );
}

export default LoginScreen

const styles = StyleSheet.create({
    main: {
        ...AppStyle.Padding.p20,

    },
    mailinput: {
        ...AppStyle.Margins.mt30
    },
    hellotheretext: {
        color: Colors.gray
    },
    forgotpassword: {
        ...AppStyle.FlexBox.rowend
    },
    createaccountbutton: {
        backgroundColor: Colors.white
    },
    createtext: {
        color: Colors.black
    },
    orview: {
        ...AppStyle.Margins.mt10,
    },
    orimage: {
        height: 19,
        width: '100%'
    },
})