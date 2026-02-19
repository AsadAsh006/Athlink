import { StyleSheet, } from 'react-native'
import React, { useEffect, useState } from 'react'
import { CustomButton, MixedText, OTPInput, WelcomeSection } from '../../component';
import { AppStyle, Colors } from '../../theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppStrings } from '../../constants';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from 'react-native-screens/lib/typescript/native-stack/types';
import { RootStackParamList } from '../../constants/AppStrings';

const OtpVerifyAccount = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const [timer, setTimer] = useState(60); // 1 minute countdown
    const [isDisabled, setIsDisabled] = useState(true); // Disable Resend button initially

    useEffect(() => {
        if (timer > 0) {
            const interval = setInterval(() => {
                setTimer(prevTimer => prevTimer - 1);
            }, 1000);
            return () => clearInterval(interval); // Cleanup on unmount
        } else {
            setIsDisabled(false); // Enable Resend button when timer reaches 0
        }
    }, [timer]);

    const handleOTPComplete = (otp: string) => {
        console.log('OTP Entered:', otp);
        // You can handle OTP submission here (e.g., API call)
    };

    const handleResend = () => {
        setTimer(60); // Reset timer to 60 seconds
        setIsDisabled(true); // Disable Resend button
        // Add any additional functionality for resending the OTP
    };

    return (
        <SafeAreaView style={styles.mainconatiner}>
            <KeyboardAwareScrollView >

                <WelcomeSection
                    welcomeText={AppStrings.VerifyAccount}
                    normaltext={AppStrings.Verifyyouraccountbyentering}
                    boldtext={AppStrings.abcdgmail}
                    showBackArrow={true}
                />
                <OTPInput length={4} onOTPComplete={handleOTPComplete} />
                <MixedText
                    normalText={AppStrings.Codewillresendin}
                    boldText={`${timer}s`}
                />

                <CustomButton
                    onPress={() => {
                        navigation.navigate(AppStrings.Createusername)
                    }}
                    title={AppStrings.Confirm}
                />
                <CustomButton
                    onPress={handleResend}
                    title={AppStrings.Resend}
                    buttonStyle={{ backgroundColor: Colors.transparent }}
                    textStyle={{ color: Colors.black }}
                    disabled={isDisabled}
                />

            </KeyboardAwareScrollView>
        </SafeAreaView>
    );
}

export default OtpVerifyAccount

const styles = StyleSheet.create({
    mainconatiner: {
        ...AppStyle.Padding.p20,
    }
})