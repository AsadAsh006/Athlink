import { ImageStyle, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Image } from 'react-native'
import IonIcon from 'react-native-vector-icons/Ionicons'
import Entypo from 'react-native-vector-icons/Entypo'
import OctiIcon from 'react-native-vector-icons/Octicons'

import { Colors } from '../../theme'

interface TouchIconProps {
    source?: any,
    Cstyle?: ImageStyle,
    onPress?: () => void,
    tintColor?: string,
    Ionicon?: boolean,
    image?: boolean,
    heartColor?: string,
    iconname?: any,
    Octiicon?: any,
    entypo?: any,

}

const TouchIcons: React.FC<TouchIconProps> = ({ source, Cstyle, onPress, tintColor, image, Ionicon, heartColor, iconname, entypo, Octiicon }) => {
    return (
        <View>
            <TouchableOpacity onPress={onPress}>
                {image ? <Image tintColor={tintColor} source={source} style={Cstyle} /> : null}
                {Octiicon ? <OctiIcon name={iconname} size={24} color={Colors.black} /> : null}
                {entypo ? <Entypo name={iconname} size={25} color={Colors.black} /> : null}
                {Ionicon ? <IonIcon name={iconname} size={35} color={heartColor} /> : null}
            </TouchableOpacity>
        </View>
    )
}

export default TouchIcons

const styles = StyleSheet.create({})