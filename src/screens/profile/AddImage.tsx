// import { FlatList, ImageBackground, PermissionsAndroid, Platform, StyleSheet, Text, View } from 'react-native'
// import React, { useState } from 'react'
// import { SafeAreaView } from 'react-native-safe-area-context'
// import { AppStyle, Colors } from '@scr/theme'
// import { AppBar, CustomButton, TouchIcons } from '@scr/component'
// import { CameraOptions, ImageLibraryOptions, ImagePickerResponse, launchCamera, launchImageLibrary } from 'react-native-image-picker'
// import { AppStrings } from '@scr/constants'

// const AddImage = () => {
//     const [imageUri, setImageUri] = useState<string[]>([]);
//     const [isHappiest, setIsHappiest] = useState<boolean[]>([]);

//     const handleImagePress = (index: number) => {
//         setIsHappiest(prev => {
//             const newLikedImages = [...prev];
//             newLikedImages[index] = !newLikedImages[index]; // Toggle the liked state
//             return newLikedImages;
//         });
//     };
//     // const openImagePicker = () => {
//     //     const options: ImageLibraryOptions = {
//     //         mediaType: 'photo', // 'photo' or 'video'
//     //         includeBase64: false,
//     //         maxHeight: 2000,
//     //         maxWidth: 2000,
//     //     };


//     //     launchImageLibrary(options, (response: ImagePickerResponse) => {
//     //         if (response.didCancel) {
//     //             console.log('User cancelled image picker');
//     //         } else if (response.errorCode || response.errorMessage) {
//     //             console.log('Image picker error: ', response.errorCode || response.errorMessage);
//     //         } else if (response.assets) {
//     //         } else if (response.assets) {
//     //             const imageUri = (response.assets[0] as { uri: string }).uri; // TypeScript understands this is valid now
//     //             if (imageUri) {
//     //                 setImageUri(prevUris => [...prevUris, imageUri])
//     //             }
//     //         }
//     //     });
//     // };



//     const FlatData = () => {
//         return (
//             <View style={{ flexGrow: 1 }}>
//                 <FlatList
//                     data={imageUri}
//                     showsVerticalScrollIndicator={false}
//                     keyExtractor={(item, index) => index.toString()} // Use index as key
//                     renderItem={({ item, index }) => (
//                         <ImageBackground
//                             source={{ uri: item }}
//                             imageStyle={styles.imageStyle}
//                             style={styles.PImages}
//                         >
//                             <TouchIcons
//                                 heartColor={isHappiest[index] ? Colors.ButtonColor : Colors.white}
//                                 Ionicon={true}
//                                 onPress={() => handleImagePress(index)} // Call onPress with index
//                                 iconname={isHappiest[index] ? 'heart' : 'heart-outline'}
//                             />
//                         </ImageBackground>
//                     )}
//                 />
//             </View>
//         )
//     }

//     const requestCameraPermission = async (): Promise<boolean> => {
//         if (Platform.OS === 'android') {
//             try {
//                 const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA);
//                 return granted === PermissionsAndroid.RESULTS.GRANTED;
//             } catch (error) {
//                 console.error('Camera permission request error:', error);
//                 return false;
//             }
//         }
//         // For iOS, ensure the permission is declared in Info.plist
//         return true;
//     };

//     const handleCameraLaunch = async () => {
//         const hasPermission = await requestCameraPermission();
//         if (!hasPermission) {
//             console.log('Camera permission denied');

//             alert('Camera access is required to take photos. Please enable it in your settings.');
//             return;
//         }

//         const options: CameraOptions = {
//             mediaType: 'photo',
//             includeBase64: false,
//             maxHeight: 2000,
//             maxWidth: 2000,
//         };

//         launchCamera(options, (response: ImagePickerResponse) => {
//             if (response.didCancel) {
//                 console.log('User cancelled camera');
//             } else if (response.errorCode || response.errorMessage) {
//                 console.log('Camera Error: ', response.errorCode || response.errorMessage);
//             } else if (response.assets && response.assets.length > 0) {
//                 const imageUri = response.assets[0].uri; // TypeScript should infer this correctly
//                 if (imageUri) {
//                     setImageUri(prevUris => [...prevUris, imageUri]); // Add new image URI to the array
//                 }
//             }
//         });
//     };



//     return (
//         <SafeAreaView style={styles.mainview}>
//             <AppBar showBack={true} title={AppStrings.image} />
//             <View style={{ flex: 1 }}>
//                 <FlatList
//                     data={imageUri}
//                     showsVerticalScrollIndicator={false}
//                     keyExtractor={(item, index) => index.toString()} // Use index as key
//                     renderItem={({ item, index }) => (
//                         <ImageBackground
//                             source={{ uri: item }}
//                             imageStyle={styles.imageStyle}
//                             style={styles.PImages}
//                         >
//                             <TouchIcons
//                                 heartColor={isHappiest[index] ? Colors.ButtonColor : Colors.white}
//                                 Ionicon={true}
//                                 onPress={() => handleImagePress(index)} // Call onPress with index
//                                 iconname={isHappiest[index] ? 'heart' : 'heart-outline'}
//                             />
//                         </ImageBackground>
//                     )}
//                 />
//             </View>
//             <CustomButton title={AppStrings.Addimage} onPress={handleCameraLaunch} buttonStyle={styles.buttonstyle} />
//         </SafeAreaView>
//     )
// }

// export default AddImage

// const styles = StyleSheet.create({
//     mainview: {
//         ...AppStyle.FlexBox.flex1,
//         ...AppStyle.Padding.p10,
//     },
//     imageStyle: {
//         borderRadius: 12,
//     },
//     PImages: {
//         marginTop: 20,
//         height: 350,
//         width: 'auto',
//         justifyContent: 'flex-end',
//         alignItems: 'flex-end',
//         padding: 30,
//     },
//     buttonstyle: {
//         position: 'absolute', left: 0, right: 0, bottom: 0, marginHorizontal: 10
//     }
// })

// function alert(arg0: string) {
//     throw new Error('Function not implemented.')
// }

import { FlatList, ImageBackground, PermissionsAndroid, Platform, StyleSheet, Text, View, Modal, Alert } from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppStyle, Colors } from '@scr/theme';
import { AppBar, CustomButton, TouchIcons } from '@scr/component';
import { CameraOptions, ImagePickerResponse, launchCamera } from 'react-native-image-picker';
import { AppStrings } from '@scr/constants';

const AddImage = () => {
    const [imageUri, setImageUri] = useState<string[]>([]);
    const [isHappiest, setIsHappiest] = useState<boolean[]>([]);
    const [modalVisible, setModalVisible] = useState(false);

    const handleImagePress = (index: number) => {
        setIsHappiest(prev => {
            const newLikedImages = [...prev];
            newLikedImages[index] = !newLikedImages[index]; // Toggle the liked state
            return newLikedImages;
        });
    };

    const requestCameraPermission = async (): Promise<boolean> => {
        if (Platform.OS === 'android') {
            try {
                const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA);
                return granted === PermissionsAndroid.RESULTS.GRANTED;
            } catch (error) {
                console.error('Camera permission request error:', error);
                return false;
            }
        }
        return true; // For iOS, handle permissions in Info.plist
    };

    const handleCameraLaunch = async () => {
        const hasPermission = await requestCameraPermission();
        if (!hasPermission) {
            setModalVisible(true); // Show modal if permission is denied
        } else {
            const options: CameraOptions = {
                mediaType: 'photo',
                includeBase64: false,
                maxHeight: 2000,
                maxWidth: 2000,
            };



            launchCamera(options, (response: ImagePickerResponse) => {
                if (response.didCancel) {
                    Alert.alert('User cancelled camera');
                } else if (response.errorCode || response.errorMessage) {
                    console.log('Camera Error: ', response.errorCode || response.errorMessage);
                } else if (response.assets && response.assets.length > 0) {
                    const imageUri = response.assets[0].uri; // TypeScript should infer this correctly
                    if (imageUri) {
                        setImageUri(prevUris => [...prevUris, imageUri]); // Add new image URI to the array
                    }
                }
            });
        }
    };

    const handleRequestPermission = async () => {
        console.log("Requesting camera permission...");
        const hasPermission = await requestCameraPermission();
        console.log("Camera permission granted:", hasPermission);
        if (hasPermission) {
            setModalVisible(false); // Close the modal
            handleCameraLaunch(); // Launch the camera
        } else {
            console.log("Camera permission denied.");
        }
    };

    const handleCloseModal = () => {
        setModalVisible(false);
    };

    return (
        <SafeAreaView style={styles.mainview}>
            <AppBar showBack={true} title={AppStrings.image} />
            <View style={{ flex: 1 }}>
                <FlatList
                    data={imageUri}
                    showsVerticalScrollIndicator={false}
                    keyExtractor={(item, index) => index.toString()} // Use index as key
                    renderItem={({ item, index }) => (
                        <ImageBackground
                            source={{ uri: item }}
                            imageStyle={styles.imageStyle}
                            style={styles.PImages}
                        >
                            <TouchIcons
                                heartColor={isHappiest[index] ? Colors.ButtonColor : Colors.white}
                                Ionicon={true}
                                onPress={() => handleImagePress(index)} // Call onPress with index
                                iconname={isHappiest[index] ? 'heart' : 'heart-outline'}
                            />
                        </ImageBackground>
                    )}
                />
            </View>
            <CustomButton title={AppStrings.Addimage} onPress={handleCameraLaunch} buttonStyle={styles.buttonstyle} />

            {/* Modal for Camera Permission */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={handleCloseModal}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalText}>This app needs camera access to function properly. Please grant permission.</Text>
                        <CustomButton title="Request Permission" onPress={handleRequestPermission} buttonStyle={styles.closeButton} />
                        <CustomButton title="Close" onPress={handleCloseModal} buttonStyle={styles.closeButton} />
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

export default AddImage;

const styles = StyleSheet.create({
    mainview: {
        ...AppStyle.FlexBox.flex1,
        ...AppStyle.Padding.p10,
    },
    imageStyle: {
        borderRadius: 12,
    },
    PImages: {
        marginTop: 20,
        height: 350,
        width: 'auto',
        justifyContent: 'flex-end',
        alignItems: 'flex-end',
        padding: 30,
    },
    buttonstyle: {
        position: 'absolute', left: 0, right: 0, bottom: 0, marginHorizontal: 10,
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
        width: 300,
        padding: 20,
        backgroundColor: 'white',
        borderRadius: 10,
        alignItems: 'center',
    },
    modalText: {
        marginBottom: 15,
        textAlign: 'center',
    },
    closeButton: {
        width: '100%',
        marginVertical: 5,
    },
});
