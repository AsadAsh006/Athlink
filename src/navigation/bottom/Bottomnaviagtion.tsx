import { Image, StyleSheet, } from 'react-native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react'
import { AppStrings } from '@scr/constants';

import Chatscreen from '@scr/screens/bottombar/Chatscreen';
import Eventsscreens from '@scr/screens/bottombar/Eventsscreens';
import Profilescreen from '@scr/screens/bottombar/Profilescreen';
import { Colors } from '@scr/theme';
import Homescreen from '@scr/screens/bottombar/Homescreen';
import images from '@scr/assets/images';


const Tab = createBottomTabNavigator();

const Bottomnaviagtion = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: false,
                tabBarActiveTintColor: Colors.ButtonColor,
                tabBarInactiveTintColor: Colors.black2
            }}>
            <Tab.Screen name={AppStrings.HomeScreen} component={Homescreen}
                options={{
                    tabBarIcon: ({ color, }) => (
                        <Image
                            source={images.Athicon} // Replace with your image path
                            style={{ width: 36, height: 20, tintColor: color }} // Adjust size and tintColor if needed
                        />
                    )
                }}
            />
            <Tab.Screen name={AppStrings.Chatscreen} component={Chatscreen}
                options={{

                    tabBarIcon: ({ color, focused }) => (
                        <Image
                            source={focused ? images.Redhearticon : images.Hearticon} // Replace with your image path
                            style={{ width: 22, height: 20, tintColor: color }} // Adjust size and tintColor if needed
                        />
                    )
                }}
            />
            <Tab.Screen name={AppStrings.Eventscreen} component={Eventsscreens}
                options={{

                    tabBarIcon: ({ focused }) => (
                        <Image
                            source={focused ? images.Calendarredicon : images.Eventsicon} // Replace with your image path
                            style={{ width: 24, height: 24, }} // Adjust size and tintColor if needed
                        />
                    )
                }}
            />
            <Tab.Screen name={AppStrings.Profilescreen} component={Profilescreen}
                options={{

                    tabBarIcon: ({ focused }) => (
                        <Image
                            source={focused ? images.Profileredicon : images.profileicon} // Replace with your image path
                            style={{ width: 16, height: 20, }} // Adjust size and tintColor if needed
                        />
                    )
                }}
            />
        </Tab.Navigator>

    )
}

export default Bottomnaviagtion

const styles = StyleSheet.create({})