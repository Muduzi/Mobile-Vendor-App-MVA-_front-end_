import { Feather } from "@expo/vector-icons";
import { useLayoutEffect } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import VideoUpload from '../components/videoUploadForm';

const VideoUploadScreen = ({ navigation }) => {
    
    const { backButton } = styles;

    useLayoutEffect(() => {
        navigation.setOptions({
            headerLeft: () => (
                <View>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={backButton}>
                        <Feather name={'arrow-left'} size={20} />
                    </TouchableOpacity>  
                </View>
                
            )
        });
    }, [navigation]);
    
    return(
        <VideoUpload />
    );
};

const styles = StyleSheet.create({
    backButton: {
        width: 'auto',
        height: 'auto',
        paddingHorizontal: 5,
        paddingVertical: 2,
        marginLeft: 10,
    }
});

export default VideoUploadScreen;


