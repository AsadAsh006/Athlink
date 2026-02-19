import { FlatList, StyleSheet, Text, View, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState } from 'react';
import { AppBar, CustomText, SwipableItem } from '@scr/component';
import { AppStyle, Colors } from '@scr/theme';
import { NotificationData } from '@scr/data/Dummydata';


// Import the SwipableItem component

interface NotificationProps {
    id: number;
    title: string;
    time: string;
    message: string;
}

const Notification: React.FC = () => {
    const [data, setData] = useState<NotificationProps[]>(NotificationData);

    // Delete handler
    const handleDeleteItem = (id: number) => {
        const updatedData = data.filter((item) => item.id !== id);
        setData(updatedData);
    };

    // FlatList render item using SwipableItem
    const renderItem = ({ item }: { item: NotificationProps }) => (

        <SwipableItem
            onDelete={() => handleDeleteItem(item.id)} // Pass the delete handler
        >
            <View style={styles.container}>
                <View style={{ ...AppStyle.Padding.p10, }}>
                    <View style={{ ...AppStyle.FlexBox.rowspacebetween, }}>
                        <CustomText textStyle={styles.flatText} text={item.title} />
                        <CustomText textStyle={styles.titletime} text={item.time} />
                    </View>
                    <CustomText textStyle={styles.NotifiText} text={item.message} />
                </View>
            </View>
        </SwipableItem>
    );

    return (
        <SafeAreaView style={{ ...AppStyle.Padding.p10, flex: 1 }}>
            <AppBar showBack={true} title='Notifications' />
            <View style={{ marginVertical: 20, }}>
                <FlatList
                    data={data}
                    renderItem={renderItem}
                    showsVerticalScrollIndicator={false}
                    keyExtractor={(item) => item.id.toString()}
                />
            </View>
        </SafeAreaView>
    );
};

export default Notification;

const styles = StyleSheet.create({

    flatText: {
        ...AppStyle.Fonts.f15,
        color: Colors.black,
    },
    NotifiText: {
        marginTop: 5,
        ...AppStyle.Fonts.f15w400,
        color: Colors.gray,
    },
    container: {
        marginTop: 5,
        ...AppStyle.Padding.ph10,
        borderBottomWidth: 1,
        width: '100%',
        height: 'auto',
        borderColor: Colors.lightgray,

    },
    titletime: {
        ...AppStyle.Fonts.f13w400,
        color: Colors.black
    },
});