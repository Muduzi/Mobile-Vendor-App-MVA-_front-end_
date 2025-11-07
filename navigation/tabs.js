import { Feather } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import ContentScreen from '../src/components/productList';
import ViewVideo from '../src/components/viewVideo';
import Content from '../src/screens/content';
import LocationScreen from '../src/screens/location';
import ProfileScreen from '../src/screens/profile';
import VideoUploadScreen from '../src/screens/videoUpload';

const Stack = createStackNavigator();

const InAppNavigation = () => (
    <Stack.Navigator>
        <Stack.Group
            screenOptions={{

            }}
        >
            <Stack.Screen 
                name='content' 
                component={Content} 
                options={{
                    headerTitle: ''
                }}
            />
            <Stack.Screen 
                name='productList'
                component={ContentScreen}
                options={{
                    headerTitle: ''
                }}
            />
            <Stack.Screen 
                name='viewVideo'
                component={ViewVideo}
                options={{
                    headerTitle: ''
                }}
            />
            <Stack.Screen 
                name='videoUpload' 
                component={VideoUploadScreen} 
                options={{
                    headerTitle: ''
                }}
            />
        </Stack.Group>
    </Stack.Navigator>  
);


const Tab = createBottomTabNavigator();

const Tabs = () => {
    return(
        <Tab.Navigator 
        screenOptions={{
            tabBarActiveTintColor:'#2B3856',
            tabBarInactiveTintColor: 'gray',
            tabBarAllowFontScaling: '20px',
        }}>
            
            <Tab.Screen name={'Home'} component={InAppNavigation} options={{
                tabBarIcon: ({focused}) => <Feather name={'home'} size={20} color={focused ? 'gray' : '#2B3856'} />,
                headerStyle: {backgroundColor: 'transparent', shadowColor: 'transparent'},
                headerShown: false,
            }}/>
            <Tab.Screen name={'location'} component={LocationScreen} options={{
                tabBarIcon: ({focused}) => <Feather name={'map'} size={20} color={focused ? 'gray' : '#2B3856'}/>,
                headerShown: false
            }}/>

            <Tab.Screen name={'profile'} component={ProfileScreen} options={{
                tabBarIcon: ({focused}) => <Feather name={'user'} size={20} color={focused ? 'gray' : '#2B3856'}/>,
                headerStyle: {backgroundColor: 'transparent', shadowColor: 'transparent', elevation: false},
                headerShown: false
            }}/>

        </Tab.Navigator>
    )
};

export default Tabs;

/*
<Tab.Screen name={'signUp'} component={SignUpScreen} options={{
            tabBarIcon: ({focused}) => <Feather name={'user'} size={20} color={focused ? '#2B3856': 'gray'}/>,
            headerShown: true
        }}/>
        <Tab.Screen name={'login'} component={LoginScreen} options={{
            tabBarIcon: ({focused}) => <Feather name={'log-in'} size={20} color={focused ? '#2B3856': 'gray'}/>,
            headerShown: false
        }}/>
*/