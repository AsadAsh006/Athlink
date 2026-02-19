import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { AppStyle, Colors } from '@scr/theme'
import CustomText from '../text'

interface HomeIConProps {
    text: String,
    image: undefined,
}

const HomeOptionIcon: React.FC<HomeIConProps> = ({ text, image }) => {

    return (

        <View style={AppStyle.FlexBox.rowCenter}>
            <Image source={image} resizeMode='contain' style={styles.optionicon} />

            <Text style={styles.OnlyText}>{text}</Text>
            <CustomText text='|' textStyle={{ color: Colors.gray, marginHorizontal: 5 }} />
        </View>

    )
}

export default HomeOptionIcon

const styles = StyleSheet.create({
    OnlyText: {
        color: Colors.darkblack,
        ...AppStyle.Fonts.font14,
        marginHorizontal: 5
    },
    optionicon: {
        height: 15,
        width: 15,
        marginRight: 8

    },
})