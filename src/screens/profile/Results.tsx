import { FlatList, Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AppBar, CustomText } from '@scr/component'
import { LeaderProfile } from '@scr/data/Dummydata'
import { AppStyle, Colors } from '@scr/theme'
import images from '@scr/assets/images'
import { AppStrings } from '@scr/constants'
const Results = () => {

    return (
        <View style={styles.container}>
            <SafeAreaView style={AppStyle.FlexBox.flex1}>
                <View style={{ flex: 0.23, }}>
                    <AppBar showBack={true} title='Tennis ' containerStyle={{ backgroundColor: Colors.red, ...AppStyle.Padding.p20 }} titleStyle={{ color: Colors.white }} iconStyle={{ tintColor: Colors.white }} />
                </View>
                <View style={{}}>

                </View>
                <View style={styles.containerfour}>
                    <View style={{ backgroundColor: Colors.black, width: 112, height: 50, alignItems: 'center', borderTopLeftRadius: 30, borderTopRightRadius: 30 }}>
                        <View style={{ position: 'absolute', height: 68, width: 68, top: -80, alignItems: 'center' }}>
                            <Image source={images.crown} style={styles.crown} />
                            <Image source={images.G1} style={[styles.secondImage, { borderColor: Colors.yellow }]} />
                        </View>
                    </View>


                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', }}>
                        <View style={styles.leadContainer}>
                            <View style={{ alignItems: 'center' }}>
                                <View style={{ position: 'absolute', height: 70, width: 68, top: -50, alignItems: 'center' }}>
                                    <Image source={images.G1} style={styles.thirdImage} />
                                </View>

                                <View style={{ padding: 20, alignItems: 'center' }}>
                                    <CustomText text={AppStrings.jackson} textStyle={styles.nameText} />
                                    <CustomText text={AppStrings.Leadusername} textStyle={styles.Leadusername} />
                                    <Image source={images.Bronzemedal} style={styles.silvermedal} />
                                </View>
                            </View>
                            <View style={{ flex: 1, backgroundColor: Colors.black }}>
                                <View style={AppStyle.FlexBox.center}>
                                    <CustomText textStyle={styles.nameText} text={AppStrings.Eiden} />
                                    <CustomText textStyle={styles.Leadusername} text={AppStrings.Leadusername} />
                                    <Image source={images.Goldmedal} style={styles.goldmedal} />
                                </View>
                            </View>

                            <View style={{ alignItems: 'center' }}>
                                <View style={{ position: 'absolute', height: 70, width: 68, top: -50, alignItems: 'center' }}>
                                    <Image source={images.G1} style={[styles.thirdImage, { borderColor: Colors.green }]} />
                                </View>
                                <View style={[{ padding: 20, alignItems: 'center' }]}>
                                    <CustomText text={AppStrings.jackson} textStyle={styles.nameText} />
                                    <CustomText text={AppStrings.Leadusername} textStyle={styles.Leadusername} />
                                    <Image source={images.Bronzemedal} style={styles.silvermedal} />
                                </View>
                            </View>
                        </View>
                    </View>
                </View>
                <View style={{ flex: 0.6, justifyContent: 'flex-end', }}>
                    <FlatList
                        data={LeaderProfile}
                        contentContainerStyle={{ backgroundColor: Colors.black, flexGrow: 1, borderTopLeftRadius: 30, borderTopRightRadius: 30, ...AppStyle.Padding.p10 }}
                        renderItem={({ item, index }) => {
                            return (
                                <View style={{ padding: 10, flexDirection: 'row', alignItems: 'center', }}>
                                    <Text style={styles.numberstyle}>{item.number}</Text>
                                    <Image source={typeof item.image === 'string' ? { uri: item.image } : item.image} style={styles.flatImage} />
                                    <View>
                                        <Text style={styles.nameText}>{item.name}</Text>
                                        <Text style={styles.Leadusername}>{item.username}</Text>
                                    </View>
                                </View>
                            )
                        }}

                    />
                </View>
            </SafeAreaView>
        </View>
    )
}

export default Results

const styles = StyleSheet.create({
    container: {
        ...AppStyle.FlexBox.flex1,
        backgroundColor: Colors.blue
    },
    topstyle: {
        ...AppStyle.Padding.p5,
        backgroundColor: Colors.red,
        ...AppStyle.Margins.m5,
    },
    topText: {
        ...AppStyle.FlexBox.flex1,
        ...AppStyle.Fonts.textcenter,
        ...AppStyle.Fonts.f16,
        color: Colors.white,
    },
    leadContainer: {
        backgroundColor: Colors.lightblue,
        borderRadius: 10,
        flex: 1,
        flexDirection: 'row',
        marginHorizontal: 20,
    },
    mleadContainer: {
        width: 300,
        borderRadius: 10,
        ...AppStyle.FlexBox.rowBetween
    },

    secondImage: {
        height: 74,
        width: 74,
        borderWidth: 2.5,
        borderColor: Colors.red,
        borderRadius: 34,
    },
    thirdImage: {
        height: 68,
        width: 68,
        borderWidth: 2.5,
        borderColor: Colors.red,
        borderRadius: 34,
    },
    flatImage: {
        height: 50,
        width: 50,
        borderWidth: 2.5,
        borderColor: Colors.red,
        borderRadius: 25,
        ...AppStyle.Margins.mh10,
        overflow: 'hidden'
    },
    nameText: {
        color: Colors.white,
        ...AppStyle.Fonts.f16,
        ...AppStyle.Fonts.textCenter,
    },
    Leadusername: {
        color: Colors.white,
        ...AppStyle.Fonts.f12w300,
        ...AppStyle.Fonts.textCenter,
        ...AppStyle.Padding.pv3
    },
    silvermedal: {
        height: 31,
        width: 23,
    },
    crown: {
        height: 27,
        width: 34,
        marginVertical: 5,
    },
    goldmedal: {
        height: 57,
        width: 40,
    },
    containerfour: {
        alignItems: 'center',
        ...AppStyle.Margins.mt20,
        flex: 0.3,

    },
    numberstyle: {
        color: Colors.white,
        ...AppStyle.Fonts.f24w500,
        ...AppStyle.Padding.ph20
    },

})