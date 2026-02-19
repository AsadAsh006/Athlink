import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { CustomText } from '@scr/component'; // Adjust the import based on your structure
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { AppStyle, Colors } from '@scr/theme';

interface CustomPlansProps {
    planName: string;
    planPrice?: string;
    planDescription: string;
    features: Array<{ featureText: string }>;
    isActive?: boolean; // Add isActive prop
    onSelect?: () => void;
}

const CustomPlans: React.FC<CustomPlansProps> = ({ planName, planPrice, planDescription, features, isActive, onSelect }) => {


    return (
        <TouchableOpacity onPress={onSelect} style={[styles.plansView, isActive && styles.activeBackground]}>
            <View style={styles.headerContainer}>
                <CustomText
                    text={planName}
                    textStyle={[styles.planNameText, isActive && styles.activeText]}
                />
                <CustomText
                    text={planPrice}
                    textStyle={[styles.planPriceText, isActive && styles.activeText]}
                />
            </View>
            <CustomText
                text={planDescription}
                textStyle={[styles.planDescriptionText, isActive && styles.activeText]}
            />
            {features.map((feature, index) => (
                <View key={index} style={styles.featureContainer}>
                    <View style={[styles.checkIconContainer, { backgroundColor: isActive ? Colors.white : Colors.red }]}>
                        <Icon name="check" size={20} color={isActive ? Colors.red : "white"} />
                    </View>
                    <CustomText
                        text={feature.featureText}
                        textStyle={[styles.featureText, isActive && styles.activeText]}
                    />
                </View>
            ))}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    plansView: {
        padding: 15,
        backgroundColor: Colors.white,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: Colors.lightgray,
        marginVertical: 5,
        // transition: 'background-color 0.3s', // Add transition for smoothness if desired
    },
    activeBackground: {
        backgroundColor: Colors.red,
    },
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    planNameText: {
        fontSize: 24,
        fontWeight: '600',
        color: Colors.red,
    },
    planPriceText: {
        fontSize: 24,
        fontWeight: '600',
        color: Colors.red,
    },
    planDescriptionText: {
        ...AppStyle.Fonts.f16,
        color: Colors.black2,
    },
    featureContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 10,
    },
    checkIconContainer: {
        height: 21,
        width: 21,
        borderRadius: 2,
        backgroundColor: Colors.white, // Background is white when active
        ...AppStyle.FlexBox.center,
        marginRight: 10,
    },
    featureText: {
        ...AppStyle.Fonts.f14,
        color: Colors.black2,
    },
    activeText: {
        color: 'white', // Text color changes to white when active
    },
});

export default CustomPlans;
