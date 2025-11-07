import { SafeAreaView, StyleSheet } from "react-native";
import SignUpForm from "../components/signUpForm";



const SignUpScreen = () => {
    const {mainContainer} = styles

    return(
        <SafeAreaView style={mainContainer}>
            <SignUpForm/>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    mainContainer : {
        flex:1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'white',
    },

    titleText: {
        fontSize: 20,
    },
})

export default SignUpScreen;