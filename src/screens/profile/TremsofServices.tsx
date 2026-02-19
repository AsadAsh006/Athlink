import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { PolicyItem, Tremsandcontionsdata } from '@scr/data/Dummydata';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppStyle, Colors } from '@scr/theme';
import { AppBar, CustomText } from '@scr/component';



const TremsofServices = () => {

    const renderItem = ({ item }: { item: PolicyItem }) => (
        <View style={styles.item}>
            <CustomText textStyle={styles.title}>{item.id}. {item.title}</CustomText>
            {item.content?.trim().split('\n').map((line, index) => (
                line ? (
                    <View key={index} style={{ paddingHorizontal: 15 }}>
                        {renderBulletPoint(line.trim())}
                    </View>
                ) : null
            ))}
        </View>
    );
    const renderBulletPoint = (text: string) => {
        const [boldPart, ...rest] = text.split(': ');
        return (
            <Text style={styles.content}>
                <Text style={styles.bold}>{`\u25CF  ${boldPart}`}</Text>
                <Text> {rest.join('')}</Text>
            </Text>
        );
    };

    return (
        <SafeAreaView style={styles.main}>
            <AppBar showBack={true} title='Privacy Policy' />
            <View style={{ marginVertical: 15 }}>
                <FlatList
                    showsVerticalScrollIndicator={false}
                    data={Tremsandcontionsdata}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                />
            </View>

        </SafeAreaView>
    )
}

export default TremsofServices

const styles = StyleSheet.create({
    main: {
        flex: 1, ...AppStyle.Padding.p10
    },
    item: {
        ...AppStyle.Padding.ph10,


    },
    title: {
        ...AppStyle.Fonts.f14w700,
        color: Colors.black,
        marginVertical: 10,
    },
    content: {
        ...AppStyle.Fonts.f14w400,
        color: Colors.black,
        marginVertical: 5,
    },
    bold: {
        fontWeight: 'bold',
    },
    bulletContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    bullet: {
        fontSize: 14,
    },
})