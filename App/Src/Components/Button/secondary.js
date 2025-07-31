/**
 * File :secondary-button.js
 * Description: secondary button component
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */


import React from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";

// manual import
import { Styles, COLORS, CONSTANTS } from "../../../Theme";

export default function SecondaryButton(props) {
    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            style={[Styles.height48, Styles.borderRadius48, Styles.alignItemsCenter, Styles.justifyCenter, Styles.borderWidth3, Styles.borderColorMercury, props.buttonStyle && props.buttonStyle]}
            onPress={() => props.onPress()}
            disabled={props.isDisabled || props.loading}>
            {(props.loading) ?
                <View>
                    <ActivityIndicator color={COLORS.WHITE} size={'small'} />
                </View>
                :
                <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.lineHeight22, Styles.colorDavyGrey, props.buttonTextStyle && props.buttonTextStyle]}>
                    {props.label}
                </Text>
            }
        </TouchableOpacity>
    )
}