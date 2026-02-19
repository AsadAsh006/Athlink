import { StyleSheet, View, } from 'react-native'
import React, { useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AppStyle, Colors } from '@scr/theme'
import { AppBar, CustomBottomSheet, CustomButton, CustomText, SettingsLabelWithIcon } from '@scr/component'
import CustomSwitch from '@scr/component/switch'
import { AppStrings } from '@scr/constants'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from 'react-native-screens/lib/typescript/native-stack/types'
import { RootStackParamList } from '@scr/constants/AppStrings'

interface bottomsheetprops {
    showBottomSheet: () => void;
    hideBottomSheet: () => void;
}



const Settings = () => {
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
                <AppBar showBack={true} title={AppStrings.settingandprivacy} />
            </View>

            <View style={styles.remainview}>
                <SettingsLabelWithIcon
                    showicon={true}
                    label={AppStrings.PersonalDetails}
                    onPress={() => { navigation.navigate(AppStrings.Profilestack, { screen: AppStrings.Editprofilescreen }) }}
                />
                <SettingsLabelWithIcon
                    showicon={true}
                    label={AppStrings.Account}
                    onPress={() => { navigation.navigate(AppStrings.Profilestack, { screen: AppStrings.Accountscreen }) }}
                />
                <View style={styles.Notificationview}>
                    <CustomText text={isnotification ? 'Notifications on' : 'Notifications off'} textStyle={styles.notificationtext} />
                    <CustomSwitch
                        onValueChange={handlenotification}
                    />
                </View>

                <SettingsLabelWithIcon
                    showicon={true}
                    label={AppStrings.Subscription}
                    onPress={() => { navigation.navigate(AppStrings.Profilestack, { screen: AppStrings.Subscriptionscreen }) }}
                />
                <SettingsLabelWithIcon
                    showicon={true}
                    label={AppStrings.Events}
                    onPress={() => { navigation.navigate(AppStrings.Profilestack, { screen: AppStrings.Profileeventsscreen }) }}
                />
                <SettingsLabelWithIcon
                    showicon={true}
                    label={AppStrings.Language}
                    onPress={() => { navigation.navigate(AppStrings.Profilestack, { screen: AppStrings.Selectlanguagescreen }) }}
                />
                <SettingsLabelWithIcon
                    showicon={true}
                    label={AppStrings.PrivacyPolicy}
                    onPress={() => { navigation.navigate(AppStrings.Profilestack, { screen: AppStrings.TermsofServicescren }) }}
                />
                <SettingsLabelWithIcon
                    label={AppStrings.TermsofService}
                    onPress={() => { navigation.navigate(AppStrings.Profilestack, { screen: AppStrings.PrivacyPolicyscreen }) }}
                />
                <SettingsLabelWithIcon
                    textstyles={styles.logouttext}
                    label={AppStrings.Logout}
                    onPress={showBottomSheet}
                />
            </View>
            <CustomBottomSheet ref={bottomSheetRef} barStyle={styles.bottomsheetbar} >

                <View style={styles.sheetview}>
                    <CustomText text={AppStrings.Logout} textStyle={styles.sheetlogouttext} />
                    <CustomText text={AppStrings.Areyousure} textStyle={styles.areyousuretext} />
                    <CustomButton title={AppStrings.No} onPress={() => bottomSheetRef.current?.hideBottomSheet()} />
                    <CustomButton title={AppStrings.Yes} onPress={() => bottomSheetRef.current?.hideBottomSheet()} buttonStyle={styles.yesbuttomstyle} textStyle={styles.yestext} />
                </View>
            </CustomBottomSheet>


        </SafeAreaView>
    )
}

export default Settings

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
        ...AppStyle.Padding.ph10,
        ...AppStyle.Padding.pv15,
        ...AppStyle.Margins.mt10,
        backgroundColor: Colors.white,
        borderRadius: 8,
    },
    notificationtext: {
        ...AppStyle.Fonts.f14,
        color: Colors.black
    },
    logouttext: {
        color: Colors.red,
        ...AppStyle.Fonts.f15
    },
    bottomsheetbar: {
        backgroundColor: Colors.lightgray,
        height: 5,
        width: '20%'
    },
    sheetview: {
        padding: 20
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