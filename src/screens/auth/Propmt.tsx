import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AppStyle, Colors } from '@scr/theme'
import { AppStrings } from '@scr/constants'
import { CustomButton, WelcomeSection } from '@scr/component'
import { useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '@scr/constants/AppStrings'
import { NativeStackNavigationProp } from '@react-navigation/native-stack/lib/typescript/src/types'
import images from '@scr/assets/images'

const Propmt = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const [text, setText] = useState('I am happiest when I play cricket with my old Fellow');
    const [isEditing, setIsEditing] = useState(false);
    const [prompts, setPrompts] = useState<string[]>([]);

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleDelete = () => {
        // Find the index of the current text in the prompts array
        const index = prompts.indexOf(text);

        if (index !== -1) {
            // Remove the text from the prompts array
            const updatedPrompts = [...prompts];
            updatedPrompts.splice(index, 1);
            setPrompts(updatedPrompts);
        }

        // Clear the input field
        setText('');

    };

    const handleSave = () => {
        // Implement logic for saving the edited text (e.g., update in a list or database)
        setIsEditing(false);
    };

    const handleAddPrompt = () => {
        // Implement logic for adding a new prompt (e.g., append to a list or database)
        if (text.trim() !== '') {
            setPrompts([...prompts, text]);
            setText('');
        }
    };

    return (
        <SafeAreaView style={styles.mainconatiner}>
            <View style={{ flex: 0.80 }}>
                <WelcomeSection
                    welcomeText={AppStrings.Prompts}
                    normaltext={AppStrings.Showcaseyourpersonality}
                    showBackArrow={true}
                    showSkipButton={true}
                    onSkipPress={() => navigation.navigate(AppStrings.SocialAccounts)}
                />
                <View style={styles.container}>
                    {isEditing ? (
                        <TextInput
                            value={text}
                            onChangeText={setText}
                            onBlur={handleSave}
                            style={styles.input}
                        />
                    ) : (
                        <Text style={styles.text}>{text}</Text>
                    )}

                    <TouchableOpacity onPress={handleEdit} >
                        <Image source={images.Edittext} resizeMode='cover' style={{ height: 20, width: 18 }} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={handleDelete}>
                        <Image source={images.deletetext} resizeMode='cover' style={{ height: 20, width: 18 }} />

                    </TouchableOpacity>




                </View>
                <CustomButton onPress={handleAddPrompt} title='+ Add Prompt' buttonStyle={styles.button} />


                <View style={styles.promptsContainer}>
                    {prompts.map((prompt, index) => (
                        <Text key={index} style={styles.prompt}>{prompt}</Text>
                    ))}
                </View>
            </View>
            <View style={{ justifyContent: 'flex-end', flex: 0.20 }}>
                <CustomButton
                    onPress={() => { navigation.navigate(AppStrings.SocialAccounts) }}
                    title='Continue'
                />
            </View>

        </SafeAreaView>
    )
}

export default Propmt

const styles = StyleSheet.create({
    mainconatiner: {
        flex: 1,
        ...AppStyle.Padding.p20,
    },
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.lightgray,
        borderRadius: 12,
        padding: 10,
        marginVertical: 20
    },
    text: {
        color: "black",
        fontSize: 16,
        fontWeight: '500',
        width: '79%',
        marginBottom: 10,
    },
    input: {
        color: 'black',
        width: '79%',
        padding: 10,
        marginBottom: 10,

    },
    button: {
        backgroundColor: Colors.blue,

    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
    },
    promptsContainer: {
        marginTop: 20,
    },
    prompt: {
        backgroundColor: Colors.blue,
        borderRadius: 12,
        fontSize: 16,
        paddingHorizontal: 20,
        paddingVertical: 10,
        marginTop: 10,
        color: 'white'
    },
})