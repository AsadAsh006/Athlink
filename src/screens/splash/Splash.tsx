import { ImageBackground, StyleSheet, View } from 'react-native'
import React, { useEffect } from 'react'
import { useNavigation } from '@react-navigation/native';
import images from '@scr/assets/images';
import { AppStyle } from '@scr/theme';
import { AppStrings } from '@scr/constants';

const Splash = () => {
    const navigation = useNavigation();

    useEffect(() => {
        const timeout = setTimeout(() => {
            navigation.navigate(AppStrings.OnBorading);
        }, 3000);

        return () => clearTimeout(timeout);
    }, [navigation]);
    return (
        <View style={styles.container}>

            <ImageBackground
                source={images.splashimage}
                style={styles.container}
                imageStyle={{
                    resizeMode: 'cover'
                }}
            >

            </ImageBackground>
        </View>
    )
}

export default Splash

const styles = StyleSheet.create({
    container: {
        ...AppStyle.FlexBox.flex1
    }
})
