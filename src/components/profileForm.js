import { Feather } from "@expo/vector-icons";
import * as ImagePicker from 'expo-image-picker';
import * as SecureStorage from 'expo-secure-store';
import { useEffect, useState } from "react";
import {
    Alert, Image, Platform, Pressable, ScrollView, StyleSheet,
    Text, TextInput, TouchableOpacity, View
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import api from './api';

const ProfileForm = () => {
    const [updateProfileData, setUpdateProfileData] = useState({
        About: '', Contact1: '', Contact2: '',
        City: '', Country: '', Instagram: '', Facebook: '', X: ''
    });
    const [imageUri, setImageUri] = useState(null);
    const [access, setAccess] = useState(null);
    const [profile, setProfile] = useState({});
    const [profilePhoto, setProfilePhoto] = useState(null);
    const [user, setUser] = useState({});

    const retrieveJwtToken = async () => {
        try{
            const access = await SecureStorage.getItemAsync(`access`);
            setAccess(access);            
        } catch(error) {
            console.log(`error ======================== ${error}`);
            return null;
        };           
    };

    const retrieveUserInfo = async () => {
        try{
            const userObject = await SecureStorage.getItemAsync(`user`);
            const userProfile = await SecureStorage.getItemAsync('userProfile');
            
            setUser(JSON.parse(userObject));
            const profileObject = JSON.parse(userProfile);
            setProfile(profileObject);
            setProfilePhoto(profileObject.Photo);
            
        } catch(error) {
            console.log(`error ======================== ${error}`);
            return null;
        };  
    };

    useEffect(() => {
        retrieveJwtToken();
        retrieveUserInfo();
        console.log(`=====================${profile.Photo}`)
        setProfilePhoto(profile.Photo);
    }, []);

    const selectImage = async () => {
        const pickImagePermission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if ( !pickImagePermission.granted ){
            Alert.alert('Allow access to Photo Library to select an image')
            return;
        };
        
        const selectedImage = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            quality: 1,
            allowsEditing: false
        });

        if ( !selectedImage.canceled ) {
            setImageUri(selectedImage.assets[0].uri);
        };
    };

    const takePicture = async () => {
        const cameraPermission = await ImagePicker.requestCameraPermissionsAsync();
        if ( !cameraPermission.granted ) {
            Alert.alert('Allow access to camera to take a photo');
        };

        const capturedPhoto = await ImagePicker.launchCameraAsync({
            mediaTypes: ['images'],
            quality: 1,
            allowsEditing: false
        });

        if ( !capturedPhoto.canceled) {
            setImageUri(capturedPhoto.assets[0].uri);
        };
    };
    
    const handleOnchange = (name, value) => {
        if (name === 'username') {
            setUser((prev) => ({...prev, [name]: value}));
        } else{
            setUpdateProfileData((prev) => ({...prev, [name]: value}));
            setProfile((prev) => ({...prev, [name]: value}));
        };
    };


    const handleSubmit = async () => {
        try{
            const updatedUser = await api.patch(`/user/`, user);
            if (updatedUser){
                const user = JSON.stringify({
                    'firstname': updatedUser.data.firstname,
                    'lastname': updatedUser.data.lastname,
                    'username': updatedUser.data.username,
                    'email': updatedUser.data.email,
                });
                await SecureStorage.setItemAsync('user', user);
                setUser(updatedUser.data);
                // console.log('user1 ===================================', user);
            }
            
            const formData = new FormData();
            for (const i in updateProfileData){      
                formData.append(i, updateProfileData[i]);
            };

            if (imageUri) {
                formData.append('Photo', {
                    uri: imageUri,
                    type: 'image/jpeg',
                    name: 'profile.jpeg'
                });
            }

            if (formData){
                const updatedUserprofile = await api.patch(`profile/`, formData);
                if (updatedUserprofile){
                    setProfile(updatedUserprofile.data);
                    setProfilePhoto(updatedUserprofile.data.Photo);
                    const profile = JSON.stringify(updatedUserprofile.data);
                    await SecureStorage.setItemAsync('userProfile', profile);
                    
                }
            }else{
                console.log('empt-------------------------------')
            }    
            console.log('changes***************made**************successfully');
            
        }catch(error){
            console.log('ERROR !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!', error);
            profile.Photo = profilePhoto;
        };
    };
    
    const {mainContainer, imageContainer, imageContainerImage, imageContainerButtonContainer,
        imageContainerButton, imageContainerButtonText, about, phone, area, socialMedia,
        textInput, aboutInput, fieldText, formButton, formButtonText,} = styles

    return (
        <SafeAreaView style={mainContainer}>
            <ScrollView contentContainerStyle={styles.subContainer} style={{width:'100%'}}>
                <View style={imageContainer}> 
                    <Pressable style={imageContainerImage} onPress={ selectImage } >
                        {imageUri? 
                            <Image 
                                source={{uri: imageUri}}
                                style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: 300}}
                                defaultSource={require('../../assets/images/defaultImages/add-photo4.png')}
                            /> :
                            <Image 
                                source={{ uri: `http://192.168.80.29:8000/${profilePhoto}?token=${access}`}}
                                style={ {width: '100%', height: '100%', objectFit: 'cover', borderRadius: 300}}
                                defaultSource={require('../../assets/images/defaultImages/add-photo4.png')}
                            />
                        }
                        
                    </Pressable> 
                    
                    <View style={imageContainerButtonContainer}>
                        <TouchableOpacity style={imageContainerButton} onPress={takePicture}>
                            <Feather name={'camera'} size={20} color={'#2B3856'} />
                            <Text style={imageContainerButtonText}>take picture</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={imageContainerButton} onPress={selectImage}>
                            <Feather name={'image'} size={20} color={'#2B3856'} />
                            <Text style={imageContainerButtonText}>select image</Text>
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={about}>
                    <Text style={fieldText}>Username</Text>
                    <TextInput
                        style={textInput}
                        value={user.username} 
                        onChangeText={(text) => handleOnchange('username', text) } 
                        placeholder='username'
                    />
                    <Text style={fieldText}>About</Text>
                    <TextInput
                        multiline={true}
                        style={aboutInput}
                        value={profile.About} 
                        onChangeText={(text) => handleOnchange('About', text) } 
                        placeholder='about'
                    />
                </View>
                <View style={phone}>
                    <Text style={fieldText}>Phone Number 1</Text>
                    <TextInput
                        style={textInput}
                        value={profile.Contact1} 
                        onChangeText={(text) => handleOnchange('Contact1', text) } 
                        placeholder='+265 ** ** ** ** *'
                    />
                    <Text style={fieldText}>Phone Number 2</Text>
                    <TextInput
                        style={textInput}
                        value={profile.Contact2} 
                        onChangeText={(text) => handleOnchange('Contact2', text) } 
                        placeholder='+265 ** ** ** ** *'
                    />
                </View>
                <View style={area}> 
                    <Text style={fieldText}>City</Text>
                    <TextInput
                        style={textInput}
                        value={profile.City} 
                        onChangeText={(text) => handleOnchange('City', text) } 
                        placeholder='city'
                    />
                    <Text style={fieldText}>Country</Text>
                    <TextInput
                        style={textInput}
                        value={profile.Country} 
                        onChangeText={(text) => handleOnchange('Country', text) } 
                        placeholder='country'
                    />
                </View>
                <View style={socialMedia}>
                    <Text style={fieldText}>Facebook</Text>
                    <TextInput
                        style={textInput}
                        value={profile.Facebook} 
                        onChangeText={(text) => handleOnchange('Facebook', text) } 
                        placeholder='facebook link'
                    />
                    <Text style={fieldText}>Instagram</Text>
                    <TextInput
                        style={textInput}
                        value={profile.Instagram} 
                        onChangeText={(text) => handleOnchange('Instagram', text) } 
                        placeholder='instagram link'
                    />
                    <Text style={fieldText}>x</Text>
                    <TextInput
                        style={textInput}
                        value={profile.X} 
                        onChangeText={(text) => handleOnchange('X', text) } 
                        placeholder='x link'
                    />
                </View>
                
                <TouchableOpacity onPress={handleSubmit} style={formButton}>
                    <Text style={formButtonText}>SignUp</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
            
    );
};

const styles = StyleSheet.create({
    mainContainer: {
        flex:1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'white',

    },
    subContainer: {
        flexGrow:1,
        alignSelf: 'center',
        alignItems: 'flex-start',
        justifyContent: 'space-around',
        position: 'relative',
        rowGap: 35,
        width: '100%',
        minHeight:'100%',
        maxHeight: 'auto',
        paddingHorizontal: 15,
        backgroundColor: 'white',
    },
    imageContainer: {
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        height: 300,
        marginTop: 20,
        padding: 10,
        borderWidth: 1,
        borderColor: '#F9F6EE',
        borderRadius: 30,
        backgroundColor: '#f8f9fa',
    },
    imageContainerImage: {
        width: '55%',
        height: '70%',
        backgroundColor: 'white', 
        borderRadius: 100
    },
    imageContainerButtonContainer: {
        flexDirection: 'row',
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'space-around',
        width: '100%',
        height: '25%',
        marginTop: 20,
        padding: 10,
        borderColor: 'green',
        borderRadius: 30,
    },
    imageContainerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        width: 130,
        height: 35,
        padding:5,
        borderColor: '#2B3856',
        borderWidth: 1,
        borderRadius: 25
    
    },
    imageContainerButtonText: {
        color: '#36454F',
        fontSize: 14,
    },
    fieldText: {
        color: '#2B3856',
        fontSize: 15,
        width:'100%',
        height: '20px',
    },

    titleText: {
        fontSize: 20,
    },

    textInput: {
        width:'100%',
        height: '20px',
        color: '#36454F',
        fontSize: 15,
        backgroundColor: '#f8f9fa',
        borderColor: 'transparent',
        borderWidth: 1,
        borderRadius: 15,
    },

    aboutInput: {
        textAlignVertical: 'top',
        width:'100%',
        height: 150,
        color: '#36454F',
        fontSize: 15,
        backgroundColor: '#f8f9fa',
        borderColor: 'transparent',
        borderWidth: 1,
        borderRadius: 15,
    },

    formButton: {
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        color: 'white',
        paddingVertical: 10,
        paddingHorizontal: 50,
        backgroundColor: '#2B3856',
        borderRadius: 15,

        ...Platform.select({
            ios: {
                shadowColor: 'black',
                shadowOffset: { width: 1.5, height: 1 },
                shadowOpacity: 0.5,
                shadowRadius: 3.84,
            },
            android: {
                elevation: 1,
                borderRadius: 15
            }
        }),
        marginBottom: 10

    },

    formButtonText: {
        color: 'white',
        fontSize: 14
    },

    about: {
        alignItems: 'flex-start',
        justifyContent: 'space-around',
        width: '98%',
        height: 370,
        marginTop: 5,
        backgroundColor: 'white',
        paddingVertical: 5,
        paddingHorizontal: 10
    },
    
    phone: {
        alignItems: 'flex-start',
        justifyContent: 'space-around',
        width: '98%',
        height: 260,
        marginTop: 5,
        backgroundColor: 'white', 
        paddingVertical: 5,
        paddingHorizontal: 10
    },

    area: {
        alignItems: 'flex-start',
        justifyContent: 'space-around',
        width: '98%',
        height: 280,
        marginTop: 5,
        backgroundColor: 'white',
        paddingVertical: 5,
        paddingHorizontal: 10
    },

    socialMedia: {
        alignItems: 'flex-start',
        justifyContent: 'space-around',
        width: '98%',
        height: 390,
        marginTop: 5,
        backgroundColor: 'white',
        paddingVertical: 5,
        paddingHorizontal: 10
    },

});

export default ProfileForm;

