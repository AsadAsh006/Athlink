import { StyleSheet, Text, View } from 'react-native'
import React, { useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AppBar, CustomBottomSheet, CustomButton, CustomText, SettingsLabelWithIcon } from '@scr/component'
import { AppStrings } from '@scr/constants'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from 'react-native-screens/lib/typescript/native-stack/types'
import { RootStackParamList } from '@scr/constants/AppStrings'
import { AppStyle, Colors } from '@scr/theme'


interface bottomsheetprops {
    showBottomSheet: () => void;
    hideBottomSheet: () => void;
}



const Account = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    const [isnotification, setisnotification] = useState(true);
    const bottomSheetRef = useRef<bottomsheetprops>(null);

    const handlenotification = (value: any) => {
        setisnotification(value);
    };

    const showBottomSheet = () => {
        if (bottomSheetRef.current) {
            bottomSheetRef.current?.showBottomSheet();
        }
    };

    return (
        <SafeAreaView style={styles.main}>
            <View style={styles.appbarview}>
                <AppBar showBack={true} title={AppStrings.Account} />
            </View>

            <View style={styles.remainview}>
                <SettingsLabelWithIcon
                    showicon={true}
                    label={AppStrings.Bookmarks}
                    onPress={() => { }}
                />
                <SettingsLabelWithIcon
                    showicon={true}
                    label={AppStrings.Images}
                    onPress={() => { navigation.navigate(AppStrings.Profilestack, { screen: AppStrings.Addimagescreen }) }}
                />


                <SettingsLabelWithIcon
                    showicon={true}
                    label={AppStrings.Prompts}
                    onPress={() => { navigation.navigate(AppStrings.AuthStack, { screen: AppStrings.Promptscreen }) }}
                />
                <SettingsLabelWithIcon
                    showicon={true}
                    label={AppStrings.SportsInterest}
                    onPress={() => { navigation.navigate(AppStrings.AuthStack, { screen: AppStrings.Selecetinterest }) }}
                />
                <SettingsLabelWithIcon
                    showicon={true}
                    label={AppStrings.SocialAccounts}
                    onPress={() => { navigation.navigate(AppStrings.AuthStack, { screen: AppStrings.SocialAccounts }) }}
                />
                <SettingsLabelWithIcon
                    label={AppStrings.DeleteAccount}
                    onPress={showBottomSheet}
                />
            </View>
            <CustomBottomSheet ref={bottomSheetRef} barStyle={styles.bottomsheetbar} >

                <View style={styles.sheetview}>
                    <CustomText text={AppStrings.DeleteAccount} textStyle={styles.sheetlogouttext} />
                    <CustomText text={AppStrings.Areyousuredeleteaccout} textStyle={styles.areyousuretext} />
                    <CustomButton title={AppStrings.No} onPress={() => bottomSheetRef.current?.hideBottomSheet()} />
                    <CustomButton title={AppStrings.Yes} onPress={() => bottomSheetRef.current?.hideBottomSheet()} buttonStyle={styles.yesbuttomstyle} textStyle={styles.yestext} />
                </View>
            </CustomBottomSheet>


        </SafeAreaView>
    )
}

export default Account

const styles = StyleSheet.create({
    main: {
        flex: 1, ...AppStyle.Padding.p20
    },
    appbarview: {
        flex: 0.08,
    },
    remainview: {
        flex: 0.92,
    },
    Notificationview: {
        ...AppStyle.FlexBox.rowspacebetweenalignscenter,
        ...AppStyle.Padding.p10,
        ...AppStyle.Margins.mt10,
        backgroundColor: Colors.white,
        borderRadius: 8,
    },
    notificationtext: {
        ...AppStyle.Fonts.f14,
        color: Colors.black
    },

    bottomsheetbar: {
        backgroundColor: Colors.lightgray,
        height: 5,
        width: '20%'
    },
    sheetview: {
        padding: 20,
    },
    sheetlogouttext: {
        textAlign: 'center',
        ...AppStyle.Fonts.f16
    },
    areyousuretext: {
        textAlign: 'center',
        color: Colors.gray,
        ...AppStyle.Margins.mv10
    },
    yesbuttomstyle: {
        backgroundColor: Colors.lightgray
    },
    yestext: {
        color: Colors.black
    }
})