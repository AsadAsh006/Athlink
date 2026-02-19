import { StyleSheet, } from 'react-native'
import React from 'react'
import { AppStrings } from '@scr/constants';
import { About, Account, Achievements, AddImage, EditProfile, Notification, PrivacyandPolicy, Profileevents, Results, Selectlanguage, Settings, Subscription, Thanksforsubscription, TremsofServices, UpgradetoAthlinkPlus, } from '@scr/screens/profile';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


const Stack = createNativeStackNavigator();


const ProfileStack = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>

            <Stack.Screen name={AppStrings.AboutScreen} component={About} />
            <Stack.Screen name={AppStrings.AchievementScreen} component={Achievements} />
            <Stack.Screen name={AppStrings.UpgradetoAthlinkplusScreen} component={UpgradetoAthlinkPlus} />
            <Stack.Screen name={AppStrings.Settingsscreen} component={Settings} />
            <Stack.Screen name={AppStrings.Accountscreen} component={Account} />
            <Stack.Screen name={AppStrings.Resultsscreen} component={Results} />
            <Stack.Screen name={AppStrings.Notifiactionscreen} component={Notification} />
            <Stack.Screen name={AppStrings.Addimagescreen} component={AddImage} />
            <Stack.Screen name={AppStrings.Selectlanguagescreen} component={Selectlanguage} />
            <Stack.Screen name={AppStrings.Subscriptionscreen} component={Subscription} />
            <Stack.Screen name={AppStrings.Subscirptionthanksscreen} component={Thanksforsubscription} />
            <Stack.Screen name={AppStrings.Editprofilescreen} component={EditProfile} />
            <Stack.Screen name={AppStrings.TermsofServicescren} component={TremsofServices} />
            <Stack.Screen name={AppStrings.PrivacyPolicyscreen} component={PrivacyandPolicy} />
            <Stack.Screen name={AppStrings.Profileeventsscreen} component={Profileevents} />




        </Stack.Navigator>
    )
}

export default ProfileStack

const styles = StyleSheet.create({})