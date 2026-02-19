import React, { useRef, forwardRef, useImperativeHandle, useState, ReactNode } from 'react';
import {
    View,
    StyleSheet,
    Animated,
    PanResponder,
    Dimensions,
    Easing,
    TouchableWithoutFeedback,
    StyleProp,
    ViewStyle,
} from 'react-native';

const { height } = Dimensions.get('window');

interface BottomSheetProps {
    children: ReactNode;
    onClose?: () => void;
    barStyle?: ViewStyle;
}

const CustomBottomSheet = forwardRef(({ children, onClose, barStyle }: BottomSheetProps, ref) => {
    const translateY = useRef(new Animated.Value(height)).current;
    const overlayOpacity = useRef(new Animated.Value(0)).current;
    const [isVisible, setIsVisible] = useState(false);

    const panResponder = useRef(
        PanResponder.create({
            onMoveShouldSetPanResponder: (_, gestureState) => {
                return !(gestureState.dy === 0);
            },
            onPanResponderMove: (_, gestureState) => {
                if (gestureState.dy > 0) {
                    Animated.event([null, { dy: translateY }], {
                        useNativeDriver: false,
                    })(_, gestureState);
                }
            },
            onPanResponderRelease: (_, gestureState) => {
                if (gestureState.dy > height / 3) {
                    hideBottomSheet();  // Close sheet when swiped down
                } else {
                    Animated.spring(translateY, {
                        toValue: 0,
                        useNativeDriver: false,
                        friction: 6,
                        tension: 50,
                    }).start();
                }
            },
        })
    ).current;

    useImperativeHandle(ref, () => ({
        showBottomSheet() {
            setIsVisible(true);
            Animated.parallel([
                Animated.timing(translateY, {
                    toValue: 0,
                    duration: 300,
                    easing: Easing.out(Easing.ease),
                    useNativeDriver: false,
                }),
                Animated.timing(overlayOpacity, {
                    toValue: 1,
                    duration: 300,
                    easing: Easing.out(Easing.ease),
                    useNativeDriver: false,
                }),
            ]).start();
        },
        hideBottomSheet() {
            hideBottomSheet();
        },
    }));

    const hideBottomSheet = () => {
        Animated.parallel([
            Animated.timing(translateY, {
                toValue: height,
                duration: 300,
                easing: Easing.in(Easing.ease),
                useNativeDriver: false,
            }),
            Animated.timing(overlayOpacity, {
                toValue: 0,
                duration: 300,
                easing: Easing.in(Easing.ease),
                useNativeDriver: false,
            }),
        ]).start(() => {
            setIsVisible(false);  // Close the sheet
            if (onClose) onClose();  // Call onClose when finished closing
        });
    };

    return isVisible ? (
        <View style={styles.overlayContainer}>
            <TouchableWithoutFeedback onPress={hideBottomSheet}>
                <Animated.View style={[styles.overlay, { opacity: overlayOpacity }]} />
            </TouchableWithoutFeedback>
            <Animated.View
                style={[
                    styles.bottomSheetContainer,
                    { transform: [{ translateY }] },
                ]}
                {...panResponder.panHandlers}
            >
                <View style={[styles.handleBar, barStyle && barStyle]} />
                {children}
            </Animated.View>
        </View>
    ) : null;
});

const styles = StyleSheet.create({
    overlayContainer: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'flex-end',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    bottomSheetContainer: {
        width: '100%',
        backgroundColor: 'white',
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 5,
    },
    handleBar: {

        borderRadius: 2.5,
        alignSelf: 'center',
        marginTop: 15,
    },
});

export default CustomBottomSheet;