import axios from "axios";
import { useState } from "react";
import { Alert, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';


const SignUpForm = (navigation) => {
    const [formData, setFormData] = useState({username: '', email: '', password1: '', password2: ''})
    
    const handleOnchange = (name, value) => {
        setFormData((prev) => ({...prev, [name]: value}));
    };

    const handleSubmit = async () => {
        if(formData.password1 === formData.password2){
            console.log({
                firstName: formData.firstName, 
                lastName: formData.lastName, 
                username: formData.username, 
                email: formData.email,
                password: formData.password2
            })
            await axios.post('http://192.168.7.29:8000/register/', {
                'first_name': formData.firstName, 
                'last_name': formData.lastName, 
                'username': formData.username, 
                'email': formData.email,
                'password': formData.password2
            })
            .then(response => console.log(response.data))
            .catch(error => console.log(error))
        }else{
            Alert.alert('passwords do not match')
        }
        
    } 

    const {textInput, fieldText, formButton, formButtonText} = styles
    return (
            <ScrollView contentContainerStyle={styles.subContainer} style={{width:'100%'}}>
                <Text style={fieldText}>UserName</Text>
                <TextInput
                    style={textInput}
                    value={formData.username} 
                    onChangeText={(text) => handleOnchange('username', text) } 
                    placeholder='username'
                />
                <Text style={fieldText}>Email</Text>
                <TextInput
                    style={textInput}
                    value={formData.email} 
                    onChangeText={(text) => handleOnchange('email', text) } 
                    placeholder='email'
                    keyboardType="email-address"
                />
                <Text style={fieldText}>Password</Text>
                <TextInput
                    style={textInput}
                    value={formData.password1} 
                    onChangeText={(text) => handleOnchange('password1', text) } 
                    placeholder='password'
                />
                <Text style={fieldText}>Repeat Password</Text>
                <TextInput
                    style={textInput}
                    value={formData.password2} 
                    onChangeText={(text) => handleOnchange('password2', text) } 
                    placeholder='repeat password'
                />
                
                <TouchableOpacity onPress={handleSubmit} style={formButton}>
                    <Text style={formButtonText}>SignUp</Text>
                </TouchableOpacity>
            </ScrollView>
    );
}

const styles = StyleSheet.create({
    subContainer: {
        flexGrow:1,
        alignSelf: 'center',
        alignItems: 'flex-start',
        justifyContent: 'space-around',
        position: 'relative',
        rowGap: 35,
        width: '96%',
        marginBottom: 25,
        padding: 15,
        backgroundColor: 'white',
    },

    fieldText: {
        color: '#2B3856',
        fontSize: 15,
        width:'100%',
        height: '20px',
    },

    titleText: {
        fontSize: 20,
    },

    textInput: {
        width:'100%',
        height: '20px',
        color: '#36454F',
        fontSize: 15,
        backgroundColor: '#f8f9fa',
        borderColor: 'transparent',
        borderWidth: 1,
        borderRadius: 15,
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
        }),
        marginBottom: 10

    },

    formButtonText: {
        color: 'white',
        fontSize: 14
    }

})
export default SignUpForm;

