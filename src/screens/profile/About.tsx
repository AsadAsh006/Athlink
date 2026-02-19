import { Image, ImageBackground, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { AppStyle, Colors } from '@scr/theme'
import { CustomButton, CustomText, HomeOptionIcon } from '@scr/component'
import { AppStrings } from '@scr/constants'
import { useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '@scr/constants/AppStrings'
import { NativeStackNavigationProp } from 'react-native-screens/lib/typescript/native-stack/types'
import images from '@scr/assets/images'

const About: React.FC = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    return (

        <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
            <ImageBackground source={images.Aboutimage}
                imageStyle={styles.imageStyle}
                style={styles.imageview}

            >
                <View style={styles.overlay}>
                    <Image source={images.Athlinklogo2}
                        resizeMode='contain'
                        style={styles.logo}
                    />
                    <CustomButton
                        onPress={() => navigation.navigate(AppStrings.Profilestack, { screen: AppStrings.UpgradetoAthlinkplusScreen })}
                        title={AppStrings.UpgradetoAthlink}
                        buttonStyle={styles.Button}
                    />
                </View>
            </ImageBackground>
            <View style={styles.Textview}>
                <CustomText
                    text={AppStrings.Aboutme}
                    textStyle={styles.aboutmetext}
                />
                <CustomText
                    text={AppStrings.Imadedicatedrunner}

                />
            </View>
            <View style={styles.Details}>
                <View style={AppStyle.Padding.p10}>
                    <View style={{ ...AppStyle.FlexBox.rowaligncenter }}>
                        <HomeOptionIcon text={AppStrings.like} image={images.Cake} />
                        <HomeOptionIcon text={AppStrings.Gender} image={images.Gender} />
                        <HomeOptionIcon text={AppStrings.Location} image={images.Locationblack} />
                    </View>
                    <View style={{ borderBottomWidth: 1, ...AppStyle.FlexBox.row, width: '100%', ...AppStyle.Padding.p5, borderColor: Colors.lightgray, ...AppStyle.Margins.mt10 }}>
                    </View>

                    <Text style={styles.LanguageText}>{AppStrings.laguage}</Text>
                    <View style={styles.optionData}>
                        <Text style={styles.optionText}>{AppStrings.English}</Text>
                        <Text style={styles.optionText}>{AppStrings.Germen}</Text>
                    </View>
                    <Text style={styles.LanguageText}>{AppStrings.SportRef}</Text>
                    <View style={AppStyle.FlexBox.justifycenter}>
                        <Text style={styles.cricket}>{AppStrings.Cricket} : {AppStrings.beginner}</Text>
                        <Text style={styles.vollyball}>{AppStrings.VollyBall} : {AppStrings.intermediate}</Text>
                        <Text style={styles.cricket}>{AppStrings.Workout} : {AppStrings.expert}</Text>
                    </View>
                </View>
            </View>


        </ScrollView>
    )

}

export default About

const styles = StyleSheet.create({
    imageStyle: {
        height: 178,
        width: '100%',
        borderRadius: 12,
    },
    imageview: {
        marginTop: 20
    },
    overlay: {
        ...AppStyle.FlexBox.center,
        height: 178,
        width: 'auto',
        backgroundColor: 'rgba(0,0,0,0.5)',
        borderRadius: 12
    },
    logo: {
        height: 20, width: '40%'
    },
    Button: {
        backgroundColor: Colors.transparent,
        borderWidth: 1,
        borderColor: Colors.white,
        borderRadius: 28,
        width: '60%'
    },
    Textview: {
        backgroundColor: Colors.white,
        ...AppStyle.Padding.p10,
        ...AppStyle.Margins.mv15,
        borderRadius: 12
    },
    aboutmetext: {
        ...AppStyle.Fonts.f16
    },


    LanguageText: {
        ...AppStyle.Fonts.f16,
        color: Colors.black,
        ...AppStyle.Margins.mv5
    },

    Details: {
        backgroundColor: Colors.white,
        borderRadius: 16,
        ...AppStyle.Margins.mt10,
        ...AppStyle.Padding.p10,
    },

    optionData: {
        ...AppStyle.FlexBox.row,
    },
    optionText: {
        color: Colors.white,
        ...AppStyle.Fonts.f14,
        marginRight: 5,
        borderRadius: 5,
        ...AppStyle.Fonts.textcenter,
        backgroundColor: Colors.red,
        ...AppStyle.Padding.p10,
        paddingHorizontal: 20,
    },
    cricket: {
        color: Colors.white,
        ...AppStyle.Fonts.f14,
        marginRight: 5,
        width: '50%',
        marginVertical: 5,
        borderRadius: 5,
        backgroundColor: Colors.red,
        ...AppStyle.Padding.p10,
        paddingLeft: 15,
    },
    vollyball: {
        color: Colors.white,
        ...AppStyle.Fonts.f14,
        marginRight: 5,
        width: '62%',
        marginVertical: 5,
        borderRadius: 5,
        backgroundColor: Colors.red,
        ...AppStyle.Padding.p10,
        paddingLeft: 15,

    },
})