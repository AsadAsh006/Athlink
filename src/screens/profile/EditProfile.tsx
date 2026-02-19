import { Image, PermissionsAndroid, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { AppStyle, Colors } from '@scr/theme'
import { AppBar, CustomButton, Editprofilecomponent } from '@scr/component'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ImageLibraryOptions, ImagePickerResponse, launchImageLibrary } from 'react-native-image-picker'
import { Genderoptions, languageoptions } from '@scr/data/Dummydata'



const EditProfile = () => {

    const [imageUri, setImageUri] = useState<string | undefined>(undefined);
    const [isEditData, setIsEditData] = useState(true);
    const [isDate, setIsDate] = useState('');
    const [isName, setIsName] = useState('');
    const [lastname, setlastname] = useState('');
    const [location, setlocation] = useState('');
    const [bio, setbio] = useState('');
    const [selectedValue, setSelectedValue] = useState<string | null>(null);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [langugeDropdownOpen, setlangugeDropdownOpen] = useState(false);
    const [language, setlanguage] = useState<string | null>(null);


    const handleEditData = () => {
        setIsEditData(false);
    }
    const handleSelect = (value: string, label: string) => {
        setSelectedValue(value);
        setIsDropdownOpen(false);
    };
    const langugeselect = (value: string, label: string) => {
        setlanguage(value);
        setlangugeDropdownOpen(false);
    };

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
        setlangugeDropdownOpen(false);
    };
    const languagtoggle = () => {
        setlangugeDropdownOpen(!langugeDropdownOpen);
        setIsDropdownOpen(false);

    }

    const openImagePicker = async () => {
        const hasPermission = await requestCameraPermission();
        if (!hasPermission) {
            console.log('Camera r denied');
            return;
        }

        const options: ImageLibraryOptions = {
            mediaType: 'photo', // 'photo' or 'video'
            includeBase64: false,
            maxHeight: 2000,
            maxWidth: 2000,
        };

        launchImageLibrary(options, (response: ImagePickerResponse) => {
            if (response.didCancel) {
                console.log('User cancelled image picker');
            } else if (response.errorCode || response.errorMessage) {
                console.log('Image picker error: ', response.errorCode || response.errorMessage);
            } else if (response.assets && response.assets.length > 0) {
                const uri = response.assets[0].uri; // Safely get the URI from the response
                if (uri) {
                    setImageUri(uri); // Set the image URI directly
                }
            }
        });
    };

    const requestCameraPermission = async (): Promise<boolean> => {
        if (Platform.OS === 'android') {
            const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA);
            return granted === PermissionsAndroid.RESULTS.GRANTED;
        }
        return true; // iOS permissions handled in Info.plist
    };


    return (
        <SafeAreaView style={{ flex: 1, ...AppStyle.Padding.p10 }}>
            <ScrollView>
                <View style={{ flex: 0.20 }}>
                    <AppBar showBack={true} title='Profile' showlefttitle={isEditData ? 'Edit' : ''} onleftpress={handleEditData} />
                    <View style={{ height: 95.75, width: 95.75, alignSelf: 'center', borderWidth: 1, borderColor: Colors.lightgray, borderRadius: 100, marginVertical: 30 }}>
                        <TouchableOpacity
                            onPress={openImagePicker}
                            style={{ height: 22, width: 22, zIndex: 1, borderWidth: 2, borderColor: Colors.white, borderRadius: 50, ...AppStyle.FlexBox.center, backgroundColor: Colors.red, position: 'absolute', bottom: -5, right: 20 }}>
                            <MaterialIcons name='edit' size={9} color={Colors.white} />
                        </TouchableOpacity>
                        {imageUri ? (
                            <Image source={{ uri: imageUri }} style={{ height: '100%', width: '100%', borderRadius: 100 }} resizeMode='cover' />
                        ) : (
                            <Text style={{ textAlign: 'center', marginTop: 30 }}>No image selected</Text>
                        )}

                    </View>
                </View>

                <View style={{ flex: 0.70, justifyContent: "flex-end" }}>
                    <Editprofilecomponent edit={isEditData} name={true} input={true} title={isName || 'Thomas A'} onChangeText={setIsName} value={isName} placeholder={isName || 'thomasA'} />
                    <Editprofilecomponent edit={isEditData} name={true} input={true} title={lastname || 'thomas_1'} onChangeText={setlastname} value={lastname} placeholder={lastname || 'thomas_1'} />
                    <Editprofilecomponent edit={isEditData} name={true} date={true} title={isDate || '12-09-2024'} onDateChange={setIsDate} />
                    <Editprofilecomponent edit={isEditData} name={true} gender={true} title={selectedValue || 'Male'} options={Genderoptions} onPress={toggleDropdown} onselect={handleSelect} isDropdownOpen={isDropdownOpen} />
                    <Editprofilecomponent edit={isEditData} name={true} input={true} title={location || 'Newyork'} onChangeText={setlocation} value={location} placeholder={location || 'Newyork'} />
                    <Editprofilecomponent edit={isEditData} name={true} gender={true} title={language || 'English'} options={languageoptions} onPress={languagtoggle} onselect={langugeselect} isDropdownOpen={langugeDropdownOpen} />
                    <Editprofilecomponent edit={isEditData} name={true} input={true} title={bio || 'Bio'} onChangeText={setbio} value={bio} placeholder={bio || 'Bio'} />
                </View>


                <View style={{ flex: 0.10, justifyContent: 'flex-end' }}>
                    {isEditData == false && (

                        <CustomButton title='save' onPress={() => setIsEditData(true)} />)}
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default EditProfile

const styles = StyleSheet.create({})


