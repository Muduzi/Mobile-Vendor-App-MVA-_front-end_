/*import { BlurView } from 'expo-blur';
import * as SecureStorage from 'expo-secure-store';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, SafeAreaView, StyleSheet, Text, View } from "react-native";
import api from './api';

const Dataset = [
    {
        'id': 1,
        'Title': 'Slowthai',
        'Video': null,
        'Thumbnail': null,
        'Description': 'this is a desperate attempt at soemthing'
    },
    {
        'id': 2,
        'Title': 'Slowthai',
        'Video': null,
        'Thumbnail': null,
        'Description': 'this is a desperate attempt at soemthing'
    },
    {
        'id': 3,
        'Title': 'Slowthai',
        'Video': null,
        'Thumbnail': null,
        'Description': 'this is a desperate attempt at soemthing'
    },
    {
        'id': 4,
        'Title': 'Slowthai',
        'Video': null,
        'Thumbnail': null,
        'Description': 'this is a desperate attempt at soemthing'
    },
    {
        'id': 5,
        'Title': 'Slowthai',
        'Video': null,
        'Thumbnail': null,
        'Description': 'this is a desperate attempt at soemthing'
    },
    {
        'id': 6,
        'Title': 'Slowthai',
        'Video': null,
        'Thumbnail': null,
        'Description': 'this is a desperate attempt at soemthing'
    }
];

const ContentScreen = () => {
    const [products, setProducts] = useState([]);
    const [access, setAccess] = useState(null);
    const [selectedId, setSelectedId] = useState({});
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState(null);
    
    const retrieveJwtToken = async () => {
        try{
            const access = await SecureStorage.getItemAsync(`access`);
            setAccess(access);            
        } catch(error) {
            console.log(`error ======================== ${error}`);
            setErrorMessage('failed to retreive token');
            return null;
        };           
    };
    
    const getProducts = async () => {
        try{
            setLoading(true);
            const contentData = await api.get('videos/');
            const processedData = contentData.data;

            const content = processedData.map((item) => ({
                ...item, Thumbnail: item.Thumbnail || '../../assets/images/defaultImages/add-product.png'
            }));

            //console.log(`::::::::::::::::::::::::::::::::::::::::::::${content}`);
            setProducts(content.length ? content : Dataset);
            await SecureStorage.setItemAsync('Products', JSON.stringify(content));
        }catch (error){
            console.log(`Error===========================${error}`);
            setErrorMessage(error);
        }finally{
            setLoading(false);
        }

    };

    useEffect(() => {
        retrieveJwtToken();
        getProducts();
    }, []);

    useEffect(() => {
        console.log(`updates products: =================== ${products}`);
    }, [products]);

    const {mainContainer, itemContainer, listStyle, itemGlas, itemThumbnail, titleContainer,
         titleStyle, descriptionContanier, descriptionStyle, errorStyle} = styles;

    const Item = ({title, description, thumbnail}) => (
        <Pressable style={itemContainer}>
            <View style={itemGlas}>
                <BlurView
                    style={titleContainer}
                    tint="dark"
                    intensity={50}
                >
                    <Text style={titleStyle}>{title}</Text>
                </BlurView>
                <BlurView
                    style={descriptionContanier}
                    tint="dark"
                    intensity={60}
                >
                    <Text style={descriptionStyle}>{description}</Text>
                </BlurView>
            </View>
            {
                thumbnail && access?
                <Image 
                    style={itemThumbnail}
                    source={{ uri: `http://192.168.177.29:8000/${thumbnail}?token=${access}`}}
                />
                :
                <Image 
                    style={itemThumbnail}
                    source={require('../../assets/images/defaultImages/add-product.png')}
                />
            }
            
        </Pressable>
    );

    const renderItem = ({item}) => {
        return (
            <Item 
                title={item.Title}
                description={item.Description}
                thumbnail={item.Thumbnail}
            />
        );
    };

    if (loading) {
        return(
            <SafeAreaView style={mainContainer}>
                <ActivityIndicator size="large" color="#2B3856" />
            </SafeAreaView>
        );
    };

    if (errorMessage) {
        return (
            <SafeAreaView style={mainContainer}>
                <Text style={errorStyle}>{errorMessage}</Text>
            </SafeAreaView>
        );
    };

    return(
        <SafeAreaView style={mainContainer}>
            <FlatList 
                style={listStyle}
                data={products}
                renderItem={renderItem}
                keyExtractor={item => item.id}
            />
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
    
    listStyle: {
        flex: 1,
        width: '100%', 
        minHeight: '100%',
        maxHeight: 'auto',
        marginHorizontal: 10,
    },

    itemContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center',
        width: '98%', 
        height: 300,
        backgroundColor: '#f8f9fa',
        marginTop: 10,
    },

    itemThumbnail: {
        position:'relative',
        width: '100%',
        height: 300,
    },
    
    itemGlas: {
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        position: 'absolute',
        zIndex: 3,
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
    },
    
    titleContainer: {
        width:'100%',
        height: '20px',     
        backgroundColor: 'transaprent',
        borderColor: 'transparent',
        borderWidth: 1,
    },

    titleStyle: {
        color: 'white',
        fontSize: 15,
        fontWeight: 600
    },

    descriptionContanier: {
        width:'100%',
        height: '20px',
        backgroundColor: 'transparent',
        borderColor: 'transparent',
        borderWidth: 1,
    },

    descriptionStyle: { 
        color: 'white',
        fontSize: 15,
        fontWeight: 500,
    },

    errorStyle: {
        alignSelf: 'center',
        fontSize: 30,
        color: 'red'
    }
    
    
});

export default ContentScreen;
*/