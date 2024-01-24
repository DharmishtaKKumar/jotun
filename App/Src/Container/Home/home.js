/**
 * File :Home.js
 * Description:home screen
 * Author URI : https://evoquins.com
 * Integrations:NA
 * Version:1.1
 */


import React from "react";
import { View, Text } from "react-native";

// manual import
import { CONSTANTS, Styles } from "../../../Theme";
export default function Home() {
    return (
        <View>
            <Text>Login in Screen</Text>
            <Icon name={'home'}
                size={CONSTANTS.Width24}
                style={[Styles.transForm270]} />
        </View>
    )
}