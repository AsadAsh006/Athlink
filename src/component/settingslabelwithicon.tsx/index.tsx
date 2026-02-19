import { AppStyle, Colors } from '@scr/theme';
import React from 'react';
import { TouchableOpacity, StyleSheet, TextStyle } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import CustomText from '../text';

interface LabelWithIconProps {
    label: string;
    showicon?: boolean;
    onPress?: () => void;
    textstyles?: TextStyle
}

const SettingsLabelWithIcon: React.FC<LabelWithIconProps> = ({ label, onPress, showicon, textstyles }) => {
    return (
        <TouchableOpacity style={styles.container} onPress={onPress}>
            <CustomText text={label} textStyle={[styles.label, textstyles]} />
            {showicon &&
                <Icon name="chevron-forward" size={24} color={Colors.black} />
            }

        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        ...AppStyle.FlexBox.rowspacebetweenalignscenter,
        ...AppStyle.Padding.ph10,
        ...AppStyle.Padding.pv15,
        ...AppStyle.Margins.mt10,
        backgroundColor: Colors.white,
        borderRadius: 10,
    },
    label: {
        ...AppStyle.Fonts.f14,
        color: Colors.black
    },
});

export default SettingsLabelWithIcon;
