import React from 'react';
import { Text, StyleSheet } from 'react-native';
import CustomText from '../text';
import { Colors } from '@scr/theme';

interface MixedTextProps {
    normalText?: string;
    boldText?: string;
    shortText?: string;
}

const MixedText: React.FC<MixedTextProps> = ({ normalText, boldText, shortText }) => {
    return (

        <Text style={styles.normaltext}>
            {normalText}{' '}
            <CustomText textStyle={styles.boldText} text={boldText} />{' '}
            <CustomText textStyle={styles.shortText} text={shortText} />
        </Text>

    );
};

const styles = StyleSheet.create({
    normaltext: {
        fontSize: 14,
        color: Colors.gray

    },

    boldText: {
        fontWeight: 'bold',
        color: Colors.black
    },
    shortText: {
        fontSize: 14,
        color: 'black',
    },
});

export default MixedText;
