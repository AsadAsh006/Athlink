import { StyleSheet, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AppStyle, } from '@scr/theme'
import { CustomButton, SocialAccountreuse, WelcomeSection } from '@scr/component'
import { AppStrings } from '@scr/constants'
import { SocialAccountsData } from '@scr/data/Dummydata'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack/lib/typescript/src/types'
import { RootStackParamList } from '@scr/constants/AppStrings'

const SocialAccounts: React.FC = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    return (
        <SafeAreaView style={styles.maincontainer}>
            <View style={styles.flexview1}>
                <WelcomeSection
                    welcomeText={AppStrings.ConnectSocialAccounts}
                    normaltext={AppStrings.Connectyoursocialaccounts}
                    showBackArrow={true}
                    showSkipButton={true}
                    onSkipPress={() => navigation.navigate(AppStrings.Selecetinterest)}
                />
                <View style={styles.socialaccountsview}>
                    {SocialAccountsData.map((account, index) => (
                        <SocialAccountreuse key={index} logo={account.logo} name={account.name} />
                    ))

                    }
                </View>
            </View>
            <View style={styles.flexview2}>
                <CustomButton
                    onPress={() => navigation.navigate(AppStrings.Selecetinterest)}
                    title={AppStrings.Continue}
                />
            </View>
        </SafeAreaView>
    )
}

export default SocialAccounts

const styles = StyleSheet.create({
    maincontainer: {
        ...AppStyle.Padding.p20,
        ...AppStyle.FlexBox.flex1,
    },
    flexview1: {
        ...AppStyle.FlexBox.flex080
    },
    socialaccountsview: {
        ...AppStyle.Margins.mt20
    },
    flexview2: {
        ...AppStyle.FlexBox.flex020,
        ...AppStyle.FlexBox.justifyend
    }
})