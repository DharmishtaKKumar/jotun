

import React, { useEffect } from "react";
import { View, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";

import SplashScreen from 'react-native-splash-screen';

// navigation variable
const navigation = useNavigation();

// initial show quiz modal
useEffect(() => {
    navigation.openDrawer();
    SplashScreen.hide(); // hide splashscreen
}, []);

export default function New() {
    return (
        <View>
            <Text>
                this is new page
            </Text>
        </View>
    )
}