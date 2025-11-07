import React from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";


const ViewVideo = () => {
    const {main, } = styles;
    return (
        <SafeAreaView style={main}>
            <View>
                <Text>View Video Screen</Text>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    main: {
        flex: 1,
        backgroundColor: '#fff',
    },

});

export default ViewVideo;