import React, { useRef, useEffect } from 'react';
import {
    View,
    Modal,
    Animated,
    TouchableOpacity,
    StyleSheet,
    Dimensions,
    ViewStyle,
    StyleProp,
} from 'react-native';
import CustomButton from '../button';



interface CustomModalProps {
    isVisible?: any,
    onClose?: any,
    children: any,
    buttontext?: string,
    ButtonStyle?: StyleProp<ViewStyle>,
    onpress: () => void,
}

const { height, width } = Dimensions.get('window');

const AnimatedModal: React.FC<CustomModalProps> = ({ isVisible, onClose, children, buttontext, ButtonStyle, onpress }) => {
    const scaleValue = useRef(new Animated.Value(0)).current;

    const showModal = () => {
        Animated.spring(scaleValue, {
            toValue: 1,
            friction: 5,
            tension: 30,
            useNativeDriver: true,
        }).start();
    };

    const hideModal = () => {
        Animated.timing(scaleValue, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
        }).start(() => onClose());
    };

    useEffect(() => {
        if (isVisible) {
            showModal();
        } else {
            hideModal();
        }
    }, [isVisible]);

    return (
        <Modal transparent visible={isVisible} animationType="none">
            <View style={styles.overlay}>
                <TouchableOpacity style={styles.background} onPress={hideModal} />
                <Animated.View style={[styles.modalContainer, { transform: [{ scale: scaleValue }] }]}>
                    {children}
                    <CustomButton title={buttontext || ""} buttonStyle={ButtonStyle} onPress={onpress} />
                </Animated.View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    background: {
        ...StyleSheet.absoluteFillObject,
    },
    modalContainer: {
        width: width * 0.85,
        padding: 20,
        backgroundColor: 'white',
        borderRadius: 20,
        alignItems: 'center',
    },
    closeButton: {
        marginTop: 20,
        alignItems: 'center',
        padding: 10,
        backgroundColor: '#ff4757',
        borderRadius: 10,
    },
    closeButtonText: {
        color: 'white',
        fontWeight: 'bold',
    },
});

export default AnimatedModal;