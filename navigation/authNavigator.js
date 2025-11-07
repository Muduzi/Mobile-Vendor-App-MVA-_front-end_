import { createStackNavigator } from '@react-navigation/stack';
import React from "react";
import LoginScreen from "../src/screens/login";
import SignUpScreen from "../src/screens/signUp";

const Stack = createStackNavigator();

const AuthNavigator = () => {
    return (
        <Stack.Navigator>
            <Stack.Group 
            screenOptions={{
                headerShown: false

            }}>
                <Stack.Screen name="login" component={LoginScreen}/>
            </Stack.Group>
            <Stack.Group 
            screenOptions={{
                headerShadowVisible: false,
            }}>
                <Stack.Screen name="signup" component={SignUpScreen} 
                options={{
                     headerStyle : {
                        backgroundColor: 'white'
                     }
                     }}/>
            </Stack.Group>
        </Stack.Navigator>
    )
};

export default AuthNavigator;