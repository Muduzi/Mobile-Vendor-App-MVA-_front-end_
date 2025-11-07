import { Feather } from '@expo/vector-icons';
import { Button } from '@react-navigation/elements';
import * as ImagePicker from 'expo-image-picker';
import * as SecureStorage from 'expo-secure-store';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect, useState } from "react";
import {
    Alert, Image, Platform, Pressable, SafeAreaView, ScrollView,
    StyleSheet, Text, TextInput,
    TouchableOpacity, View
} from 'react-native';
import api from './api';


const VideoUpload = () => {
    const [videoInformation, setVideoInformation] = useState({
        Title: '', Description: '', Profile: ''
    });
    const [selectedVideoUri, setSelectedVideoUri] = useState({});
    const [selectedThumbnailUri, setSelectedThumbnailUri] = useState('');

    const getProfile = async () => {
        const userObject = await SecureStorage.getItemAsync(`user`);

        setVideoInformation((prev) => ({...prev, ['Profile']: JSON.parse(userObject)}));
    };

    useEffect(() => {
        getProfile();
    }, []);


    const getVideo = async () => {
        const pickImagePermission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if( !pickImagePermission.granted ){
            Alert.alert("Allow access to Photo Library to select a video")
            return;
        };

        const selectedVideo = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: 'videos',
            quality: 1,
            allowsEditing: false
        });

        if ( !selectedVideo.canceled ){
            setSelectedVideoUri(selectedVideo.assets[0]);
        };
    };

    const getThumbnail = async () => {
        const pickImagePermission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if( !pickImagePermission.granted ){
            Alert.alert("Allow access to Photo Library to select an image")
            return;
        };

        const selectedThumbnail = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: 'images',
            quality: 1,
            allowsEditing: false
        });

        if ( !selectedThumbnail.canceled ){
            setSelectedThumbnailUri(selectedThumbnail.assets[0]);
        };
    };

    const submitVideo = async () => {
        const formData = new FormData();
        
        for ( const i in videoInformation){
            formData.append(i, videoInformation[i]);
        };

        if ( !selectedVideoUri || !selectedThumbnailUri.uri){
            return Alert.alert('please select a video');
        };
        
        formData.append('Video', {
            uri: selectedVideoUri.uri,
            type: 'video/mp4',
            name: 'mva.mp4'
        });
        
        formData.append('Thumbnail', {
            uri: selectedThumbnailUri.uri,
            type: 'image/jpeg',
            name: 'mva.jpeg',
        });
        

        try{
            const uploaded = await api.post('uploadVideo/', formData);
            Alert.alert(`video upladed successfully ${uploaded}`);
            console.log("video upladed successfully");
        } catch(error){
            console.log(`failed to upload the video ===========================${error.message}`);
        };
    };

    const handleOnchange = (name, value) => {
        setVideoInformation((prev) => ({...prev, [name]: value}));
    };
    
    const player = useVideoPlayer(selectedVideoUri.uri, player => {
        player.loop = true;
        player.pause();
    });

    const {mainContainer, videoInput, thumbnailInput, fileTitle,
         fileDescription, formButton, formButtonText, fieldText, changeInput} = styles;

    return (
        <SafeAreaView style={mainContainer}>
            <ScrollView contentContainerStyle={styles.subContainer} style={{width:'100%'}}>
                {selectedVideoUri.uri ?
                    <Button style={changeInput} onPress={getVideo}>
                        <Text style={fieldText}>
                            <Feather name={'video'} size={20}/> Change Video
                        </Text>
                    </Button>:
                    <Text style={fieldText}>Select Video</Text>
                }
                {selectedVideoUri.uri ?
                    <View style={videoInput}>
                        <VideoView
                            style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: 20}}
                            player={player}
                            allowsFullscreen
                            allowsPictureInPicture
                        />
                    </View>:
                    <Pressable style={videoInput} onPress={getVideo}>
                        <Image 
                            style={{width: '100%', height: '100%', objectFit: 'scale-down', borderRadius: 300}}
                            source={require('../../assets/images/defaultImages/add-photo4.png')}
                        />
                    </Pressable>
                }
                <Text style={fieldText}>Title</Text>
                <TextInput 
                    style={fileTitle}
                    value={videoInformation.Title}
                    onChangeText={(text) => handleOnchange('Title', text)}
                    placeholder="video title"
                />
                {selectedThumbnailUri.uri ?
                    <Button style={changeInput} onPress={getThumbnail}>
                        <Text style={fieldText}>
                            <Feather name={'image'} size={20}/> Change Thumbnail
                        </Text>
                    </Button>:
                    <Text style={fieldText}>Select Thumbnail</Text>
                }
                <Pressable style={thumbnailInput} onPress={getThumbnail}>
                    {selectedThumbnailUri ?    
                        <Image 
                            style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: 20}}
                            source={{uri: selectedThumbnailUri.uri}}
                            defaultSource={require('../../assets/images/defaultImages/add-photo1.png')}
                        /> :
                        <Image 
                            style={{width: '100%', height: '100%', objectFit: "scale-down", borderRadius: 20}}
                            source={require('../../assets/images/defaultImages/add-photo4.png')}
                        />
                    }
                </Pressable>
                <Text style={fieldText}>Description</Text>
                <TextInput
                    multiline={true}
                    style={fileDescription} 
                    value={videoInformation.Description}
                    onChangeText={(text) => handleOnchange('Description', text)}
                    placeholder="video description"
                />
                <TouchableOpacity onPress={submitVideo} style={formButton}>
                    <Text style={formButtonText}>Submit Video</Text>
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
        rowGap: 20,
        width: '100%',
        minHeight:'100%',
        maxHeight: 'auto',
        paddingVertical: 10,
        paddingHorizontal: 15,
        backgroundColor: 'white',
    },

    videoInput: {
        width: '100%',
        height: 300,
        backgroundColor: '#f8f9fa', 
        borderRadius: 20
    },

    thumbnailInput: {
        width: '100%',
        height: 300,
        backgroundColor: '#f8f9fa', 
        borderRadius: 20
    },
    
    fileTitle: {
        width:'100%',
        height: '20px',
        color: '#36454F',
        fontSize: 15,
        backgroundColor: '#f8f9fa',
        borderColor: 'transparent',
        borderWidth: 1,
        borderRadius: 15,
    },

    fileDescription: {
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

    fieldText: {
        color: '#2B3856',
        fontSize: 16,
        fontWeight: 600,
        width:'100%',
        height: '20px',
        marginTop: 20,
    },

    changeInput: {
        alignItems: 'center',
        justifyContent: 'center',
        width:'auto',
        height: '20px',
        marginTop: 20,
        paddingLeft: 2,
        backgroundColor: 'transparent',
        borderColor: '#2B3856',
        borderWidth: 0
    },

    titleText: {
        fontSize: 20,
    },

});

export default VideoUpload;
