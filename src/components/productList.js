import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { BlurView } from 'expo-blur';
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
const navigation = useNavigation();

    const [products, setProducts] = useState([]);
    const [access, setAccess] = useState(null);
    const [selectedId, setSelectedId] = useState({});
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState(null);
    const [ rating, setRating ] = useState(4);
    
    const retrieveJwtToken = async () => {
        try{
            const access = await SecureStorage.getItemAsync(`access`);
            setAccess(access);            
        } catch(error) {
            //console.log(`error ======================== ${error}`);
            setErrorMessage('failed to retreive token');
            return null;
        };           
    };


    const thumbUpContent = async (contentId) => {
        try{
            await api.get(`thumbUp/${contentId}`);
        }catch (error){
            console.log(`error thumb up ======================== ${error}`);
            setErrorMessage('An error occurred while getting content thumbdown');
        };
    };


    const thumbDownContent = async (contentId) => {
        try{
            await api.get(`thumbDown/${contentId}`);
        }catch (error){
            console.log(`error thumb down ======================== ${error}`);
            setErrorMessage('An error occurred while getting content thumbdown');
        }finally{
            products.map(product => {
                if (product.id === contentId){
                    if (! product.user_thumbed_up){
                        return { ...product, user_thumbed_up: true}
                    }else{
                        return { ...product, user_thumbed_up: false}
                    }     
                };
            });
        };
    };

    
    const getProducts = async () => {
        try{
            setLoading(true);
            const contentData = await api.get('videos/');
            
            if (!contentData.data.length){
                setErrorMessage('No content available');
            }else {
                const processedData = contentData.data;
            
                const content = await processedData.map((item) => ({
                    ...item, Thumbnail: item.Thumbnail || null,
                    Profile: {
                        ...item.Profile,
                        Photo: item.Profile?.Photo || null
                    }
                }));

                console.log(`${JSON.stringify(content)}`)
                content.forEach(element => {
                    console.log(`:: ${element.Profile.Photo}`)
                });
                setProducts(content);
                await SecureStorage.setItemAsync('Products', JSON.stringify(content));
            }

        }catch (error){
            console.log(`error  getProducts ======================== ${error}`);
            setErrorMessage('No content  available');
        }finally{
            setLoading(false);
        }

    };

    useEffect(() => {
        retrieveJwtToken();
        getProducts();
    }, [access]);

    useEffect(() => {
        //console.log(`updates products: =================== ${products}`);
    }, [products]);
    

    const {mainContainer, itemContainer, listStyle, accountInformation, accountAvatar,
        nameTimePosted, accountName, videoPostedOn, itemThumbnail, titleContainer,
        videoInformation, titleStyle, descriptionContanier, descriptionStyle,
        errorStyle, productRating, ratingText, titleAndDescription,
        commentContainer, commentCount, rate} = styles;
    
    const buildMediaUrl = (path) => {
        if (! path) return null;
        if(path.startsWith('http')) return path;
        const trimmed = path.startsWith('/') ? path.slice(1) : path;
        return `http://192.168.179.29/${trimmed}`;
    };

    const Item = ({displayContent, ratingNumbers}) => {
        const profilePhotoUri = buildMediaUrl(displayContent.Profile?.Photo); 
        const thumbnailUri = buildMediaUrl(displayContent.Thumbnail);

        return(
            <Pressable style={itemContainer} onPress={() => {
                setSelectedId(displayContent.id);
                navigation.navigate('viewVideo');
            }}>
                <View style={accountInformation}>

                {
                    displayContent.Profile && access?
                        <Image 
                            style={accountAvatar}
                            source={{ uri: `${profilePhotoUri}?token=${access}`}}
                        />
                    :
                        <Image 
                            style={accountAvatar}
                            source={ require('../../assets/images/defaultImages/add-photo2.png') }
                        />
                    }
                    <Pressable style={nameTimePosted}>
                        <Text style={accountName}>{displayContent.Profile.User.username}</Text>
                        <Text style={videoPostedOn}>{displayContent.Date.slice(0,10)}</Text>
                    </Pressable>
                    
                        {ratingNumbers > 3 ? 
                            <View style={productRating}>
                                <Pressable style={rate} onPress={() => thumbUpContent(displayContent.id)}>
                                    <Text style={ratingText}>
                                        {displayContent.thumbs_up_count}<Feather name={'thumbs-up'} size={20} color={'#2B3856'}/>
                                    </Text>
                                </Pressable>
                                <Pressable style={rate} onPress={() => thumbDownContent(displayContent.id)}>
                                    <Text style={ratingText}>
                                        {displayContent.thumbs_down_count}<Feather name={'thumbs-down'} size={20} color={'#2B3856'}/>
                                    </Text>
                                </Pressable>
                            </View>
                            :
                            <View style={productRating}>
                                <Pressable style={rate} onPress={() => thumbUpContent(displayContent.id)}>
                                    <Text style={ratingText}>
                                        {displayContent.thumbs_up_count}<Feather name={'thumbs-up'} size={20} color={'white'}/>
                                    </Text>
                                </Pressable>
                                <Pressable style={rate} onPress={() => thumbDownContent(displayContent.id)}>
                                    <Text style={ratingText}>
                                        {displayContent.thumbs_down_count}<Feather name={'thumbs-down'} size={20} color={'white'}/>
                                    </Text>
                                </Pressable>
                            </View>
                        }
                        
                </View>
                {
                    displayContent.Thumbnail && access?
                        <Image 
                            style={itemThumbnail}
                            source={{ uri: `${thumbnailUri}?token=${access}`}}
                        />
                    :
                        <Image 
                            style={itemThumbnail}
                            source={require('../../assets/images/defaultImages/add-product.png')}
                        />
                }
                <BlurView
                style={videoInformation}
                tint='dark'
                intensity={90}
                >
                    <View style={titleAndDescription}>
                        <View style={titleContainer}>
                            <Text style={titleStyle}>{displayContent.Title}</Text>
                        </View>
                        <View style={descriptionContanier}>
                            <Text style={descriptionStyle}>: {displayContent.Description}</Text>
                        </View>
                    </View>
                    <View style={commentContainer}>
                        <Text style={commentCount}>
                            {displayContent.comment_count}
                        </Text>
                        <Feather name={'message-square'} size={20} color={'white'}/>
                    </View>
                </BlurView>
            </Pressable>
        );
    };

    const renderItem = ({item}) => {
        return (
            <Item 
                displayContent={item}
                ratingNumbers={rating}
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
        <FlatList 
            style={listStyle}
            data={products}
            renderItem={renderItem}
            keyExtractor={item => item.id.toString()}
        />
            
    );
};

const styles = StyleSheet.create({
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
        height: 400,
        backgroundColor: '#f8f9fa',
        marginTop: 10,
    },

    itemThumbnail: {
        position:'relative',
        width: '100%',
        height: 340,
    },
    
    accountInformation: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        columnGap: 1,
        width: '100%',
        height: 50,
        backgroundColor: '#f8f9fa',
    },
    accountAvatar: {
        width: 48,
        height: 48,
        //objectFit: 'fill',
        resizeMode: 'cover',
        backgroundColor: 'white', 
        borderRadius: 24,
    },
    nameTimePosted:{
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        width: '70%',
        height: '80%',
        backgroundColor: 'transparent'
    },
    
    accountName: {
        color: '#2B3856',
        fontSize: 15,
        fontWeight: 600,
        marginLeft: 10
    },
    videoPostedOn: {
        color: '#68686bff',
        fontSize: 12,
        fontWeight: 500,
        marginLeft: 10
    },

    productRating: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        width: '20%',
        height: '80%'
    },
    rate: {
        alignItems: 'space-around',
        justifyContent: 'center',
        width: '48%',
        height: '98%'
    },
    ratingText: {
        marginRight:10, 
        width: 'auto'
    }, 

    videoInformation: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        position: 'absolute',
        zIndex: 3,
        width: '100%',
        height: 80,
        bottom: 0,
    },  

    
    titleAndDescription: {
        width: '85%',
        height: '100%'
    },
    titleContainer: {
        width:'100%',
        height: '30%',     
    },
    titleStyle: {
        color: 'white',
        fontSize: 15,
        fontWeight: 600,
        marginLeft: 5,
    },
    descriptionContainer: {
        width:'100%',
        height: '70%',
    },
    descriptionStyle: { 
        color: 'white',
        fontSize: 14,
        fontWeight: 500,
        marginLeft: 20,
    },

    commentContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width:'15%',
        height: '50%',
    },
    commentCount: {
        alignItems: 'flex-end',
        justifyContent: 'center',
        width: 'auto',
        height: '50%',
        color: 'white',
        fontSize: 15,
        marginLeft: 10
    },

    errorStyle: {
        alignSelf: 'center',
        fontSize: 30,
        color: 'red'
    },
    
});

export default ContentScreen;