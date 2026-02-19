import { AppStyle, Colors } from '@scr/theme';
import React, { useEffect, useRef } from 'react';
import { Animated, PanResponder, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons'
const btnWidth = 60; // Button width for swipe action
const rightButtons = [''];

interface SwipableItemProps {
    onDelete: () => void;
    children: React.ReactNode;
}

export default function SwipableItem({ onDelete, children }: SwipableItemProps) {
    let panValue = { x: 0, y: 0 };
    let isOpenState = useRef(false).current;
    const pan = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
    const itemTranslate = pan.x.interpolate({
        inputRange: [-btnWidth * rightButtons.length, 0],
        outputRange: [-btnWidth * rightButtons.length, 0],
        extrapolate: 'clamp',
    });
    const translateRightBtns = pan.x.interpolate({
        inputRange: [-btnWidth * rightButtons.length, 0],
        outputRange: [0, btnWidth * rightButtons.length],
        extrapolate: 'clamp',
    });

    useEffect(() => {
        pan.addListener(value => {
            panValue = value;
        });
    }, [pan]);

    const panResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => false,
            onMoveShouldSetPanResponderCapture: (e, g) => Math.abs(g.dx) > 10,
            onMoveShouldSetPanResponder: (e, g) => false,
            onPanResponderGrant: () => {
                pan.setOffset({ x: panValue.x, y: panValue.y });
                pan.setValue({ x: 0, y: 0 });
            },
            onPanResponderMove: Animated.event([null, { dx: pan.x }], {
                useNativeDriver: false,
            }),
            onPanResponderRelease: (e, g) => {
                pan.flattenOffset();
                if (g.vx < -0.5 || g.dx < -btnWidth * rightButtons.length / 2) {
                    if (isOpenState && g.dx < 0) {
                        reset();
                        return;
                    }
                    move(true);
                    return;
                }
                reset();
            },
            onPanResponderTerminate: () => {
                reset();
            },
        })
    ).current;

    const reset = () => {
        isOpenState = false;
        Animated.spring(pan, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: true,
            bounciness: 0,
        }).start();
    };

    const move = (isOpen: boolean) => {
        isOpenState = isOpen;
        Animated.spring(pan, {
            toValue: { x: -btnWidth * rightButtons.length, y: 0 },
            useNativeDriver: true,
            bounciness: 0,
        }).start();
    };

    return (
        <View style={styles.container}>
            <Animated.View style={[styles.btnContainer, { transform: [{ translateX: translateRightBtns }], alignSelf: 'flex-end' }]}>

                <TouchableOpacity onPress={onDelete} style={[styles.btn, { backgroundColor: 'red' }]}>
                    <MaterialIcon name='delete' color={Colors.white} size={30} />
                </TouchableOpacity>

            </Animated.View>

            <Animated.View
                style={[styles.item, { transform: [{ translateX: itemTranslate }] }]}
                {...panResponder.panHandlers}
            >
                {children}
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 'auto',
        width: '100%',

    },
    item: {
        ...AppStyle.FlexBox.center,
    },
    btnContainer: {
        height: '100%',
        position: 'absolute',
        ...AppStyle.FlexBox.row
    },
    btn: {
        height: 'auto',
        width: btnWidth,
        ...AppStyle.FlexBox.center,
        ...AppStyle.FlexBox.row

    },
    btnText: {
        color: Colors.white,
        fontWeight: 'bold',
    },
})