/*
 *   File : activity-indicator.js
 *   Description : Activity indicator component
 *   Author URI : https://evoqins.com
 *   Integrations : NA
 *   Version : v1.1
 */

import React from "react";
import { View, ActivityIndicator } from "react-native";
import { COLORS, Styles } from "../../../Theme";

export default function ActivityIndicators(props) {
    return (
        <View style={[Styles.flexOne, Styles.center]}>
            <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
        </View>
    )
}