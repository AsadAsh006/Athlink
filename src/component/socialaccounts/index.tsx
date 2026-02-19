import React, { useState } from 'react';
import { View, Image, TouchableOpacity, StyleSheet } from 'react-native';
import CustomText from '../text'; // Adjust based on your project structure
import { AppStyle, Colors } from '@scr/theme'; // Ensure these imports are correct

interface SocialAccountProps {
    logo: any; // Adjust type based on your image import method
    name: string;
}

const SocialAccountreuse: React.FC<SocialAccountProps> = ({ logo, name }) => {
    const [isConnected, setIsConnected] = useState(false); // Local state for connection status

    const handlePress = () => {
        setIsConnected(prev => !prev); // Toggle connection status
    };

    return (
        <View style={styles.container}>
            <View style={styles.row}>
                <View style={styles.logoContainer}>
                    <Image source={logo} style={styles.logo} />
                    <CustomText
                        text={name}
                        textStyle={styles.text}
                    />
                </View>
                <TouchableOpacity onPress={handlePress}>
                    <CustomText
                        text={isConnected ? 'Connected' : 'Connect'}
                        textStyle={{
                            fontSize: 16,
                            fontWeight: '600',
                            color: isConnected ? Colors.red : Colors.gray,
                        }}
                    />
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.white,
        ...AppStyle.Padding.p20,
        ...AppStyle.Margins.mv5,
        borderWidth: 1,
        borderRadius: 12,
        borderColor: Colors.lightgray,
    },
    row: {
        ...AppStyle.FlexBox.rowspacebetween
    },
    logoContainer: {
        ...AppStyle.FlexBox.rowaligncenter
    },
    logo: {
        height: 24,
        width: 24,
    },
    text: {
        ...AppStyle.Fonts.f16,
        ...AppStyle.Margins.ml20
    },
});

export default SocialAccountreuse;