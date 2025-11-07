import { Feather } from "@expo/vector-icons";
import * as SecureStorage from 'expo-secure-store';
import { useEffect, useState } from "react";
import { Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from "../../context/authenticationContext";
import api from './api';

// loging in with the api thing worked this time, continue to trying to edit profile with api
const LoginForm = () => {
    const [formData, setFormData] = useState({username: '', password: ''});
    const [ showPassword, setShowPassword] = useState(false);
    useEffect(() => {
        
    }, []);
    const { login } = useAuth();
    const handleOnchange = (name, value) => {
        setFormData((prev) => ({...prev, [name]: value}));
    };

    const handleSubmit = async () => {
        try{   
            //const tokenObject =  await axios.post('http://192.168.228.29:8000/login/', formData);
            const tokenObject = await api.post('login/', formData);
            login();
            await SecureStorage.setItemAsync('access', tokenObject.data.access);
            await SecureStorage.setItemAsync('refresh', tokenObject.data.refresh);

            const user = JSON.stringify({
                'firstname': tokenObject.data.firstname,
                'lastname': tokenObject.data.lastname,
                'username': tokenObject.data.username,
                'email': tokenObject.data.email,
            });

            await SecureStorage.setItemAsync('user', user)
            const userProfile = await api.get(`/profile/${tokenObject.data.id}/`);
            const profile = JSON.stringify(userProfile.data);
            await SecureStorage.setItemAsync('userProfile', profile);


        } catch(error){
                console.log(`didn't work ${error}`);
        };

        /*
            when you a function in then the value of the promise 
            resolve or reject is passed as a parameter without
             having to explicitly pass it: setApiToken = setApiToken(value)
        */
    }; 




    const handleShowPassword = () => {
        if (!showPassword){
            setShowPassword(true);
        }else{
            setShowPassword(false);
        };
    };


    const { userNameInput, passwordInput, password, subContainer, fieldText, formButton, formButtonText } = styles
    return (
        <View style={subContainer}>
            <Text style={fieldText}>User Name</Text>
            <TextInput
                style={userNameInput}
                value={formData.username} 
                onChangeText={(text) => handleOnchange('username', text) } 
                placeholder='enter userName'
            />
            <Text style={fieldText}>Password</Text>
            <View style={passwordInput}>
                <TextInput
                    style={password}
                    value={formData.password} 
                    onChangeText={(text) => handleOnchange('password', text) } 
                    placeholder='enter password'
                    secureTextEntry={!showPassword}
                />
                <TouchableOpacity onPress={handleShowPassword}>
                    <Feather name={showPassword ? "eye": 'eye-off'} size={20} color={showPassword ? 'gray':'#2B3856'}/>
                </TouchableOpacity>
    
            </View>
            <TouchableOpacity onPress={handleSubmit} style={formButton}>
                <Text style={formButtonText}>Login</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    subContainer: {
        alignSelf: 'center',
        alignItems: 'flex-start',
        justifyContent: 'space-around',
        width: '95%',
        height:300,
    },

    fieldText: {
        color: '#2B3856',
        fontSize: 17,
        width:'100%',
        height: '20px',
    },

    userNameInput: {
        width:'100%',
        height: 50,
        color: '#36454F',
        fontSize: 15,
        backgroundColor: '#f8f9fa',
        borderColor: 'transparent',
        borderWidth: 1,
        borderRadius: 15,
    },

    passwordInput: {
        alignItems: 'center',
        flexDirection: 'row',
        width:'100%',
        height: 50,
        backgroundColor: '#f8f9fa',
        borderRadius: 15,
    },

    password: {
        width:'92%',
        height: 50,
        color: '#36454F',
        fontSize: 15,
        backgroundColor: 'transparent',
        borderColor: 'transparent',
        borderWidth: 0,
        borderRadius: 15,
    },

    inputFocused: {
        borderWidth: 1,
        borderColor: '#2B3856'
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
        })

    },

    formButtonText: {
        color: 'white',
        fontSize: 14
    }
    
});
export default LoginForm;
