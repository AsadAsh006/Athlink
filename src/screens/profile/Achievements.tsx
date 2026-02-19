import { FlatList, Image, StyleSheet, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { eventData } from '@scr/data/Dummydata'
import { AppStyle, Colors } from '@scr/theme'
import { AppStrings } from '@scr/constants'
import { CustomText } from '@scr/component'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from 'react-native-screens/lib/typescript/native-stack/types'
import { RootStackParamList } from '@scr/constants/AppStrings'
import images from '@scr/assets/images'


const Achievements: React.FC = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    return (
        <View style={{ flexGrow: 1, marginBottom: 40 }}>
            <FlatList
                showsVerticalScrollIndicator={false}
                data={eventData}
                renderItem={({ item, index }) => {
                    return (
                        <TouchableOpacity style={styles.mainFlatcolor} onPress={() => { navigation.navigate(AppStrings.Profilestack, { screen: AppStrings.Resultsscreen }) }}>
                            <Image source={item.medal} style={styles.medalstyle} />
                            <View>

                                <View style={[AppStyle.FlexBox.rowspacebetween,]}>
                                    <CustomText textStyle={styles.FText} text={item.winner} />
                                    <CustomText textStyle={styles.FText} text={item.Event} />
                                </View>
                                <View style={styles.eventName}>
                                    <CustomText textStyle={[styles.FText, { color: Colors.black }]} text={item.event} />

                                </View>


                                <View style={AppStyle.FlexBox.rowspacebetween}>
                                    <View style={AppStyle.FlexBox.rowspacebetweenalignscenter}>
                                        <Image source={images.Calendarredicon} resizeMode='contain' style={styles.icon} />
                                        <CustomText textStyle={[styles.mainText, { marginLeft: 2 }]} text={item.date} />
                                    </View>
                                    <View style={AppStyle.FlexBox.rowspacebetweenalignscenter}>
                                        <Image source={images.Rlocation} resizeMode='contain' style={styles.icon} />
                                        <CustomText textStyle={[styles.mainText, { marginLeft: 2 }]} text={item.Location} />
                                    </View>
                                </View>

                            </View>
                            <Image source={images.Arrowforward} style={styles.ArrowStyle} />
                        </TouchableOpacity>
                    )
                }}
                ListHeaderComponent={() => {
                    return (
                        <View style={styles.secmaincontainer}>
                            <View>
                                <CustomText textStyle={styles.mainText} text={AppStrings.Playedmatch} />
                                <CustomText textStyle={styles.number} text={AppStrings.matchNo} />
                            </View>
                            <View>
                                <CustomText textStyle={styles.mainText} text={AppStrings.Win} />
                                <CustomText textStyle={styles.number} text={AppStrings.TotalWin} />
                            </View>
                        </View>
                    )
                }}
            />
        </View>
    )
}

export default Achievements

const styles = StyleSheet.create({
    mainText: {
        ...AppStyle.Fonts.f14,
        color: Colors.black,
    },
    icon: {
        height: 14,
        width: 14,
    },
    number: {
        ...AppStyle.Fonts.f24w600,
        color: Colors.red,
        ...AppStyle.Fonts.textcenter,
        ...AppStyle.Padding.p10
    },
    secmaincontainer: {
        ...AppStyle.FlexBox.rowjustCenter,
        ...AppStyle.Padding.p10
    },
    medalstyle: {
        height: 42,
        width: 30,
    },
    mainFlatcolor: {
        ...AppStyle.FlexBox.rowspacebetweenalignscenter,
        ...AppStyle.Padding.p10,
        backgroundColor: Colors.white,
        ...AppStyle.Margins.mv5,
        borderRadius: 10,
        // alignSelf: 'center',

    },
    FText: {
        color: Colors.red,
        ...AppStyle.Fonts.f16
    },
    ArrowStyle: {
        height: 15,
        width: 15,
    },
    Date: {
        ...AppStyle.Fonts.f24w600,
        color: Colors.black,
    },
    eventName: {
        ...AppStyle.Margins.mv5
    }
})