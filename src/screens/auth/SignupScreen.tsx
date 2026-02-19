import { Image, ScrollView, StyleSheet, View } from 'react-native'
import React from 'react'
import { AppStyle, Colors } from '../../theme'
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from 'react-native-screens/lib/typescript/native-stack/types';

import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { CustomButton, CustomInputFiled, IconButton, WelcomeSection } from '../../component';
import { SafeAreaView } from 'react-native-safe-area-context';
import images from '@scr/assets/images';
import { AppStrings } from '@scr/constants';
import { RootStackParamList } from '@scr/constants/AppStrings';

const SignupScreen = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    return (
        <SafeAreaView style={styles.main}>
            <WelcomeSection
                welcomeText={AppStrings.Createaccount}
                normaltext={AppStrings.Pleaseenteryourdetailstoproceed}
                showBackArrow={true}
            />
            <KeyboardAwareScrollView >
                <CustomInputFiled
                    placeholder={AppStrings.Enterfullname}
                    keyBoardType='default'
                    containerStyle={styles.mailinput}
                />

                <CustomInputFiled
                    placeholder={AppStrings.Enteremail}
                    keyBoardType='email-address'

                />
                <CustomInputFiled
                    placeholder={AppStrings.Enterpassword}
                    secureEntryText={true}
                />
                <CustomInputFiled
                    placeholder={AppStrings.Enterconfirmpassword}
                    secureEntryText={true}
                />
                <CustomButton
                    onPress={() => {
                        navigation.navigate(AppStrings.OTPVerifyAccount)
                    }}
                    title={AppStrings.Register}
                />

                <View style={styles.orview}>
                    <Image source={images.or}
                        style={styles.orimage} />
                </View>

                <IconButton
                    iconSource={images.Googleicon}
                    title={AppStrings.SigninwithGoogle}
                    onPress={() => { }}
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
            </KeyboardAwareScrollView>
        </SafeAreaView>



    );
}

export default SignupScreen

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