import { Modal, Platform, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import Map from '../components/map';


const LocationScreen = () => {
    const {mainContainer, popUpView, searchLocation, textInput} = styles;
    return(
        <SafeAreaView style={mainContainer}>
            <View style={searchLocation}>
                <TextInput 
                    style={textInput}
                    placeholder='search....'
                />
            </View>
            <Map/>
            <Modal
             transparent={true}
             visible={false}
            
            >
                <View style={popUpView}>
                    <Text style={styles.modalText}>Hello from the Modal!</Text>
                </View>
            </Modal>
        </SafeAreaView>
    );
};


const styles = StyleSheet.create({
    mainContainer : {
        flex:1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: "white",
    },

    popUpView: {
        alignSelf: 'center',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        position: 'absolute',
        zIndex: 4,
        top: '30%',
        width: '90%',
        height: '30%',
        marginTop: 5,
        backgroundColor: 'rgba(211, 204, 204, 0.5)',
        shadowColor: 'black',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.5,
        shadowRadius: 3.84,
        padding: 10,
        borderRadius: 15
    },

    searchLocation: {
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
        zIndex: 4,
        top: '5%',
        width: '95%',
        height: '6%',
        marginTop: 5,
        backgroundColor: 'transparent',
        padding: 2,
   
        ...Platform.select({
            ios: {
                shadowColor: 'black',
                shadowOffset: { width: 1.5, height: 1 },
                shadowOpacity: 0.5,
                shadowRadius: 3.84,
            },
            android: {
                elevation: 5,
                borderRadius: 15
            }
        })
    },

    textInput: {
        position: 'relative',
        width:'98%',
        height: '80%',
        padding: 0,
        color: 'gray',
        backgroundColor: 'white',
        borderColor: 'white',
        borderWidth: 1,
        borderRadius: 15,
    },


})
export default LocationScreen;