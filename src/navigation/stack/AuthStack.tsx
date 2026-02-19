import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { CreateUserName, EnableLocation, ForgotPassword, LoginScreen, OtpForgotpassword, OtpVerifyAccount, PersonalDetails, Propmt, ResetPassword, SelcetInterset, SignupScreen, Socialaccounts } from '@scr/screens/auth';
import { AppStrings } from '@scr/constants';
import Splash from '@scr/screens/splash/Splash';
import OnBorading from '@scr/screens/onBoarding/OnBorading';
import Bottomnaviagtion from '../bottom/Bottomnaviagtion';


const Stack = createNativeStackNavigator();

const AuthStack = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName={AppStrings.Bottombar}>
            <Stack.Screen name={AppStrings.Splash} component={Splash} />
            <Stack.Screen name={AppStrings.OnBorading} component={OnBorading} />
            <Stack.Screen name={AppStrings.Loginscreen} component={LoginScreen} />
            <Stack.Screen name={AppStrings.Registraionscreen} component={SignupScreen} />
            <Stack.Screen name={AppStrings.OTPVerifyAccount} component={OtpVerifyAccount} />
            <Stack.Screen name={AppStrings.Createusername} component={CreateUserName} />
            <Stack.Screen name={AppStrings.Enablelocation} component={EnableLocation} />
            <Stack.Screen name={AppStrings.Forgotpasswordscreen} component={ForgotPassword} />
            <Stack.Screen name={AppStrings.Otpforgotpassword} component={OtpForgotpassword} />
            <Stack.Screen name={AppStrings.Resetpassword} component={ResetPassword} />
            <Stack.Screen name={AppStrings.PersonalDetailscreen} component={PersonalDetails} />
            <Stack.Screen name={AppStrings.Promptscreen} component={Propmt} />
            <Stack.Screen name={AppStrings.SocialAccounts} component={Socialaccounts} />
            <Stack.Screen name={AppStrings.Selecetinterest} component={SelcetInterset} />
            <Stack.Screen name={AppStrings.Bottombar} component={Bottomnaviagtion} />
            {/* <Stack.Screen name={AppStrings.UpgradetoAthlinkplusScreen} component={UpgradetoAthlinkPlus} /> */}

        </Stack.Navigator>
    )
}

export default AuthStack

const styles = StyleSheet.create({})