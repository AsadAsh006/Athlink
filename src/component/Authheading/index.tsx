import React from 'react';
import { View, Image, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { AppStyle, Colors } from '@scr/theme';
import { useNavigation } from '@react-navigation/native';
import images from '@scr/assets/images';
import CustomText from '../text';
import MixedText from '../mixedtext';

interface WelcomeSectionProps {
    welcomeText: string;
    normaltext?: string;
    boldtext?: string;
    shorttext?: string;
    showBackArrow?: boolean; // New prop for back arrow visibility
    showSkipButton?: boolean; // New prop for skip button visibility
    showimage?: boolean;
    onSkipPress?: () => void; // Function to handle skip button press
}

const WelcomeSection: React.FC<WelcomeSectionProps> = ({
    welcomeText,
    normaltext,
    boldtext,
    shorttext,
    showBackArrow = false, // Default to false
    showSkipButton = false, // Default to false
    showimage = true,
    onSkipPress,
}) => {
    const navigation = useNavigation();
    return (
        <View>
            <View style={styles.headerContainer}>
                {showBackArrow && (
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Image
                            source={images.arrowback}
                            style={{ height: 24, width: 24 }}
                        />
                    </TouchableOpacity>
                )}
                {showSkipButton && (
                    <TouchableOpacity onPress={onSkipPress}>
                        <Text style={{ fontSize: 16, fontWeight: '600', color: Colors.black }}>Skip</Text>
                    </TouchableOpacity>
                )}
            </View>
            <View style={styles.logoview}>
                {showimage && (
                    <Image source={images.Athlinklogo} style={styles.logo} />
                )}

            </View>
            <CustomText text={welcomeText} textStyle={styles.welcome} />
            <MixedText
                normalText={normaltext}
                boldText={boldtext}
                shortText={shorttext}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    logoview: {
        ...AppStyle.Margins.mt10,
        ...AppStyle.FlexBox.selfCenter, // Adjust based on your AppStyle.FlexBox.selfCenter
    },
    logo: {
        height: 60,
        width: 100,
    },
    welcome: {
        ...AppStyle.Fonts.f24B,
        ...AppStyle.Margins.mt20,
    },
    hellotheretext: {
        color: Colors.gray,
    },
});

export default WelcomeSection;
