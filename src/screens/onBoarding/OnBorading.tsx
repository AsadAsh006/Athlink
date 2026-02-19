import { StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'

import { useNavigation } from '@react-navigation/native';

import { NativeStackNavigationProp } from 'react-native-screens/lib/typescript/native-stack/types';
import { AppStrings } from '@scr/constants';
import { OnboardingSlider } from '@scr/component';
import { AppStyle } from '@scr/theme';
import { RootStackParamList } from '@scr/constants/AppStrings';



const OnBorading: React.FC = () => {

    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const handleButtonPress = () => {
        // Handle the button press (e.g., navigate to the main app screen)
        navigation.navigate(AppStrings.Loginscreen)
    };
    return (
        <View style={styles.container}>

            <OnboardingSlider onButtonPress={handleButtonPress} />

        </View>
    );
}

export default OnBorading

const styles = StyleSheet.create({
    container: {
        ...AppStyle.FlexBox.flex1
    },
})