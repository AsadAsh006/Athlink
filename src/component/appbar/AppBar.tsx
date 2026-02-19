import { Image, ImageStyle, StyleSheet, Text, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native'
import React from 'react'
import { AppStyle } from '@scr/theme';
import { useNavigation } from '@react-navigation/native';
import images from '@scr/assets/images';
import CustomText from '../text';



interface AppBarProps {
    showBack?: boolean;
    title?: string;
    showProfileMenu?: boolean;
    showNotification?: boolean;
    titleStyle?: TextStyle; // Optional style for the title
    containerStyle?: ViewStyle; // Optional style for the container
    iconStyle?: ImageStyle;
    onRightpress?: () => void;
    onleftpress?: () => void;
    showlefttitle?: string,
}

const AppBar: React.FC<AppBarProps> = ({
    showBack,
    title,
    showProfileMenu,
    showNotification,
    containerStyle,
    titleStyle,
    iconStyle,
    showlefttitle,
    onRightpress,
    onleftpress
}) => {
    const navigation = useNavigation();
    return (
        <View style={[styles.appBar, containerStyle]}>
            {showBack && (
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Image source={images.arrowback} style={[styles.icon, iconStyle]} />
                </TouchableOpacity>
            )}

            {showProfileMenu && (
                <TouchableOpacity onPress={onRightpress}>
                    <Image source={images.Profilemenu} style={styles.icon} />
                </TouchableOpacity>
            )}
            {title && <CustomText text={title} textStyle={[styles.titleText, titleStyle]} />}
            {showlefttitle &&
                <TouchableOpacity onPress={onleftpress}>
                    <CustomText text={showlefttitle} textStyle={styles.lefttitleText} />
                </TouchableOpacity>
            }
            {showNotification && (
                <TouchableOpacity onPress={onleftpress}>
                    <Image source={images.NotificationBell} style={styles.icon} />
                </TouchableOpacity>
            )}

        </View>
    )
}

export default AppBar

const styles = StyleSheet.create({
    appBar: {
        ...AppStyle.FlexBox.rowspacebetweenalignscenter,
        // Add additional styles as needed
    },
    icon: {
        width: 24,
        height: 24,
    },
    titleText: {
        flex: 1,
        ...AppStyle.Fonts.f16,
        ...AppStyle.Fonts.textcenter
        // Add additional styles as needed
    },
    lefttitleText: {
        ...AppStyle.Fonts.f16,
        ...AppStyle.Fonts.textcenter
    }
})