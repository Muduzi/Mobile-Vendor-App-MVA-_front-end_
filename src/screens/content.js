import { Feather } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { useLayoutEffect, useState } from "react";
import { Modal, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ContentScreen from "../components/productList";


const Content = ({ navigation }) => {
    useLayoutEffect(() => {
        navigation.setOptions({
            headerLeft: () => (
                <View>
                    <Text style={{marginLeft: 10, color:'#2B3856', fontSize:20, fontWeight: 600, }}>MTech</Text>
                </View>
                
            )
        });
    }, [navigation]);

    const [makeVisible, setMakeVisible] = useState(false);


    const { mainContainer, openFloatingOptions, floatingOptions, optionsContainer, 
        optionButton1,  optionButton2, closeFloatingOptions, optionButtonText} = styles;

    return(
        <SafeAreaView style={mainContainer}>
            <ContentScreen />
            {!makeVisible? 
                <TouchableOpacity onPress={() => setMakeVisible(true)}  style={openFloatingOptions}>
                    <Text>
                        <Feather name={'plus-circle'} size={30} strokeWidth={2} color={'#2B3856)'} />
                    </Text>
                </TouchableOpacity>:

                <View></View>
            }
            
            <Modal
                animationType='slide'
                transparent={true}
                visible={makeVisible}
                onRequestClose={() => {
                    setMakeVisible(!makeVisible)
                }}
            >
                <BlurView
                    tint='light'
                    intensity={100}
                    style={floatingOptions}
                >
                    <View style={optionsContainer}>

                        <TouchableOpacity onPress={() => navigation.navigate('videoUpload')}  style={optionButton1}>
                            <Text style={optionButtonText}>Post video</Text>
                            <Text>
                                <Feather name={'video'} size={25} strokeWidth={2} color={'#2B3856'} fill={'red'}/>
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => navigation.navigate('videoUpload')}  style={optionButton2}>
                            <Text style={optionButtonText}>Post Picture</Text>
                            <Text>
                                <Feather name={'image'} size={25} strokeWidth={2} color={'#2B3856'} fill={'red'}/>
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => setMakeVisible(false)}  style={closeFloatingOptions}>
                            <Text style={optionButtonText}></Text>
                            <Text>
                                <Feather name={'x-circle'} size={30} strokeWidth={2} color={'#2B3856'} fill={'red'}/>
                            </Text>
                        </TouchableOpacity>

                    </View>
                </BlurView>
            </Modal>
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

    openFloatingOptions: {
        alignSelf: 'baseline',
        position: 'absolute',
        zIndex: 3,
        top: '93%',
        right: 25,
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        borderRadius: 50

    },

    hideOpenFloatingOptions: {
        display: 'none'
    },

    floatingOptions: {
        flex: 1,
        alignSelf: 'flex-start',
        alignItems: 'flex-end',
        justifyContent: 'flex-end',
        position: 'absolute',
        zIndex: 4,
        top: 0,
        width: '100%',
        height: '100%',
        /*
        backgroundColor: 'rgba(211, 204, 204, 0.9)',
        shadowColor: 'black',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.5,
        shadowRadius: 3.84,
        elevation: 4,
        padding: 10,
        borderRadius: 15
        */
    },

    optionsContainer: {
        alignItems: 'flex-end',
        justifyContent: 'flex-end',
        backgroundColor: '',
        width: '50%',
        height: '40%'

    },

    optionButton1: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        width: '60%',
        height: 'auto',
        marginRight: 80,
        marginBottom: 10,
    },

    optionButton2: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        width: '60%',
        height: 'auto',
        marginRight: 55,
        marginBottom: 10,
    },

    closeFloatingOptions: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        width: '60%',
        height: 'auto',
        marginRight: 25,
        marginBottom: 70,
    },

    optionButtonText: {
        color: '#2B3856',
        fontSize: 17,
        fontWeight: 500
    }
});
export default Content;

/*
<TouchableOpacity onPress={() => navigation.navigate('videoUpload')} style={{marginRight: 10}}>
                        <Text>
                            <Feather name={'plus-circle'} size={20} />
                        </Text>
                    </TouchableOpacity>

                    */