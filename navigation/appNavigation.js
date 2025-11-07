import { NavigationContainer } from "@react-navigation/native";
import React from "react";
import { useAuth } from "../context/authenticationContext";
import AuthNavigator from "./authNavigator";
import Tabs from "./tabs";


const AppNavigator = () => {
    const { isAuthenticated} = useAuth();

    return(
        <NavigationContainer>
            { isAuthenticated ? <Tabs/> : <AuthNavigator/> }
        </NavigationContainer>
    );
};

export default AppNavigator;