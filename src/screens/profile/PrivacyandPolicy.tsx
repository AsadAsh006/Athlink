import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AppStyle, Colors } from '@scr/theme'
import { PolicyItem, privacyPolicyData } from '@scr/data/Dummydata'
import { AppBar, CustomText } from '@scr/component'

const PrivacyandPolicy = () => {


    const renderItem = ({ item }: { item: PolicyItem }) => (
        <View style={styles.item}>
            <CustomText textStyle={styles.title} text={item.title} />
            <CustomText textStyle={styles.content} text={item.content} />
        </View>
    );
    return (
        <SafeAreaView style={styles.main}>
            <AppBar showBack={true} title='Terms of Service' />

            <View style={{ marginVertical: 15 }}>
                <FlatList
                    showsVerticalScrollIndicator={false}
                    data={privacyPolicyData}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}


                />
            </View>

        </SafeAreaView>
    )
}

export default PrivacyandPolicy

const styles = StyleSheet.create({
    main: {
        flex: 1, ...AppStyle.Padding.p10
    },
    item: {
        ...AppStyle.Padding.ph10
    },
    title: {
        ...AppStyle.Fonts.f14w700,
        color: Colors.black,
        marginVertical: 10,
    },
    content: {
        ...AppStyle.Fonts.f14w400,
        color: Colors.black,
        marginVertical: 10,
    },
})