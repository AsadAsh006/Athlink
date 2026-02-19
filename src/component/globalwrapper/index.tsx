// GlobalWrapper.js
import { Colors } from '@scr/theme';
import React, { ReactNode } from 'react';
import { View, StyleSheet } from 'react-native';


interface GlobalWrapperProps {
    children: ReactNode; // Define the type of children
}

const GlobalWrapper: React.FC<GlobalWrapperProps> = ({ children }: any) => {
    return <View style={styles.wrapper}>{children}</View>;
};

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
        backgroundColor: Colors.appbackground, // Replace with your desired color
    },
});

export default GlobalWrapper;
