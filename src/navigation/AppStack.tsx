import { StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { AppStrings } from '@scr/constants';
import AuthStack from '@scr/navigation/stack/AuthStack';
import { GlobalWrapper } from '@scr/component';
import ProfileStack from '@scr/navigation/stack/ProfileStack';


const Stack = createNativeStackNavigator();

const AppStack: React.FC = () => {
    return (
        // <ErrorBoundary>
        <GlobalWrapper >
            <NavigationContainer>
                <StatusBar translucent={true} barStyle={'dark-content'} backgroundColor="transparent" />
                <Stack.Navigator screenOptions={{ headerShown: false }}>
                    <Stack.Screen name={AppStrings.AuthStack} component={AuthStack} />
                    <Stack.Screen name={AppStrings.Profilestack} component={ProfileStack} />

                </Stack.Navigator>

            </NavigationContainer>
        </GlobalWrapper>
        // </ErrorBoundary>
    )
}

export default AppStack

const styles = StyleSheet.create({})