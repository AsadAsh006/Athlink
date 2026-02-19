
import { CustomButton, CustomText, Dropdown, WelcomeSection } from '@scr/component';
import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppStyle, Colors } from '@scr/theme';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { AppStrings } from '@scr/constants';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack/lib/typescript/src/types';
import { RootStackParamList } from '@scr/constants/AppStrings';
import images from '@scr/assets/images';

type SportsData = {
    [key: string]: any; // Allow any value, but you can also be more specific
};

const sportsData: SportsData = {
    Cricket: images.Cricket,
    Running: images.Running,
    Workout: images.Dumbell,
    Badminton: images.Shuttlecock,
};

const experienceLevels = [
    { label: 'Beginner', value: 'Beginner' },
    { label: 'Intermediate', value: 'Intermediate' },
    { label: 'Expert', value: 'Expert' },
];

const SelcetInterset = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    const [selectedSports, setSelectedSports] = useState<any[]>([]);
    const [isSportOpen, setIsSportOpen] = useState(false);
    const [isExperienceOpen, setIsExperienceOpen] = useState(false);
    const [selectedSport, setSelectedSport] = useState<string | null>(null);
    const [selectedExperienceLevel, setSelectedExperienceLevel] = useState<string | null>(null);

    const handleSportSelection = (value: string) => {
        setSelectedSport(value);
        setIsSportOpen(false);
    };

    const handleExperienceSelection = (value: string) => {
        setSelectedExperienceLevel(value);
        setIsExperienceOpen(false);
    };

    const handleAdd = () => {
        if (selectedSport && selectedExperienceLevel) {
            setSelectedSports(prev => [...prev, {
                sport: selectedSport,
                experienceLevel: selectedExperienceLevel,
                icon: sportsData[selectedSport],
            }]);
            setSelectedSport(null);
            setSelectedExperienceLevel(null);
        }
    };

    const handleDelete = (index: number) => {
        setSelectedSports(prev => prev.filter((_, i) => i !== index));
    };

    return (
        <SafeAreaView style={styles.maincontainer}>
            <View style={styles.flexview1}>
                <WelcomeSection
                    welcomeText={AppStrings.SelectInterest}
                    normaltext={AppStrings.Pleaseselectuptofivesports}
                    showimage={false}
                />
                <Dropdown
                    options={Object.entries(sportsData).map(([label, icon]) => ({ label, value: label, icon }))}
                    onSelect={handleSportSelection}
                    isOpen={isSportOpen}
                    onPress={() => { setIsSportOpen(!isSportOpen), setIsExperienceOpen(false) }}
                    placeholder={AppStrings.SelectSport}
                    dropdownstyle={styles.customdropdownstyle1}
                />

                <Dropdown
                    options={experienceLevels}
                    onSelect={handleExperienceSelection}
                    isOpen={isExperienceOpen}
                    onPress={() => { setIsExperienceOpen(!isExperienceOpen), setIsSportOpen(false) }}
                    placeholder={AppStrings.SelectExperienceLevel}
                    dropdownstyle={styles.customdropdownstyle}

                />
                <CustomButton
                    onPress={handleAdd}
                    title={AppStrings.Add}
                    buttonStyle={{ backgroundColor: Colors.blue, ...AppStyle.Margins.mv15 }}
                />

                {selectedSports.map((sport, index) => (
                    <View key={index} style={styles.selectedSportsContainer}>
                        <View style={styles.selectedSport}>
                            <Image source={sport.icon} style={styles.icon} />
                            <View style={styles.textContainer}>
                                <CustomText text={sport.sport} textStyle={{ fontSize: 20, fontWeight: '600', color: Colors.blue }} />
                                <CustomText text={sport.experienceLevel} textStyle={{ color: Colors.gray }} />
                            </View>
                            <TouchableOpacity onPress={() => handleDelete(index)}>
                                <Ionicons name="trash" size={24} color={Colors.red} />
                            </TouchableOpacity>
                        </View>
                    </View>
                ))}

            </View>
            <View style={styles.flexview2}>
                <CustomButton
                    onPress={() => { navigation.navigate('bottombar') }}
                    title='Save'
                />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    maincontainer: {
        ...AppStyle.FlexBox.flex1,
        ...AppStyle.Padding.p20
    },
    customdropdownstyle1: {
        marginTop: 15,
        backgroundColor: Colors.white
    },
    flexview1: {
        flex: 0.80
    },
    flexview2: {
        flex: 0.20,
        justifyContent: 'flex-end'
    },
    customdropdownstyle: {
        backgroundColor: Colors.white,
        ...AppStyle.Margins.mv5

    },

    selectedSportsContainer: {
        backgroundColor: Colors.white,
        ...AppStyle.Padding.p10,
        marginVertical: 7,
        borderRadius: 7,
    },
    selectedSport: {
        flexDirection: 'row',
        alignItems: 'center',

    },

    icon: {
        width: 24,
        height: 24,
        marginRight: 10,
    },
    textContainer: {
        flex: 1, // Allow text container to grow
        marginLeft: 10,
    },
});

export default SelcetInterset;
