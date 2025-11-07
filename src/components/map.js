import * as Location from 'expo-location';
import { useEffect, useRef, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";



const Map = () => {
    const getPermission = async() => {
        let {status} = await Location.requestForegroundPermissionsAsync();

        if (status !== 'granted') {
            alert('Can not access device location, Permission was denied');
            return;
        }
    }
    useEffect(() => {
        getPermission();
    }, []);

    let places = []
    const [location, setLocation] = useState(null);
    const [errMssg, setErrMssg] = useState(null);
    const [markers, setMarkers] = useState([]);
    
    const mapRef = useRef(null);

    const getLocation = async () => {
        let { status } = await Location.requestForegroundPermissionsAsync();

        if (status !== 'granted') {
            setErrMssg('Can not access device location, Permission was denied');
            return;
        }
        
        let currentLocation = await Location.getCurrentPositionAsync({});
        setLocation(currentLocation)
    };

    const addPlace = (event) => {
        const { coordinate } =  event.nativeEvent;
        

        /*places.push(coordinate)*/

        const area = {
            latitude: parseFloat(coordinate.latitude.toFixed(4)),
            longitude: parseFloat(coordinate.longitude.toFixed(4)),
            latitudeDelta: 0.01,
            longitudeDelta: 0.01
        }
        places.push(area);
        setMarkers(places);
        
        Alert.alert(` added new coordinates:
            lati: ${area.latitude}, long: ${area.longitude}`);

        places.map((place, index) => Alert.alert(`${place.latitude}, ${place.longitude}`));

        mapRef.current.animateCamera({ center: area, zoom: 10}, { duration: 500});

    };


    const changeRegion = (region) =>{
        /*animate to region*/
        mapRef.current.animateCamera({ center: region, zoom: 10}, { duration: 500});
    }

    /*const selectedPlace = (place) => {
        Alert.alert(`latitude: ${place.latitude.toFixed(6)},\n
        longitude: ${place.longitude.toFixed(6)}`) 
    }*/

    useEffect(() => {
        getLocation();
    }, [])

    /*let text = 'waiting.....'*/

    let INITIAL_REGION = {
        latitude: -11.4390,
        longitude: 34.0084,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01
    };

    if (errMssg) {
        Alert.alert(`${errMssg}`);

    } else if(location) {
        /*text = `latitude: ${location.coords.latitude}, longtude: ${location.coords.longitude}`;*/
        INITIAL_REGION.latitude = location.coords.latitude;
        INITIAL_REGION.longitude = location.coords.longitude;

    }
    const {subContainer} = styles

    /*const Markers = places;*/

    return (
        <View style={subContainer}>
            <MapView 
                style={StyleSheet.absoluteFill}
                mapPadding={{ top: 100, bottom: 10, right: 10 }}
                provider={PROVIDER_GOOGLE}
                initialRegion={INITIAL_REGION}
                ref={mapRef}
                onRegionChangeComplete={changeRegion}
                showsUserLocation
                showsMyLocationButton
                showsCompass
                showsScale
                showsPointsOfInterest
                showsBuildings
                showsIndoors
                showsTraffic
                showsIndoorLevelPicker
                zoomEnabled
                zoomControlEnabled
                onPress={addPlace}
            >  
                {markers.map((marker, index) => (<Marker key={index} coordinate={ marker }/>)
                )}
            </MapView>
        </View>
    )
}

const styles = StyleSheet.create({
    subContainer: {
        alignSelf: 'center',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        width: '100%',
        height: '100%',
        marginTop: 5,
        backgroundColor: 'white',
        padding: 10,
        borderRadius: 15
    }
})
export default Map;