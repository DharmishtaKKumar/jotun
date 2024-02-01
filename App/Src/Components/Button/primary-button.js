
/**
 * File :primary-button.js
 * Description: primary button component
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */


import React from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";

// manual import
import { Styles, COLORS, CONSTANTS } from "../../../Theme";

export default function PrimaryButton(props) {
    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            style={[Styles.height48, Styles.borderRadius48, Styles.backgroundColorLogoBlue, Styles.alignItemsCenter, Styles.justifyCenter, props.buttonStyle && props.buttonStyle]}
            onPress={() => props.onPress()}
            disabled={props.isDisabled || props.loading}>
            {(props.loading) ?
                <View>
                    <ActivityIndicator color={COLORS.WHITE} size={'small'} />
                </View>
                :
                <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.lineHeight22, Styles.colorWhite]}>
                    {props.label}
                </Text>
            }
        </TouchableOpacity>
    )
}


// default prop handle
PrimaryButton.defaultProps = {
    isDisabled: false
}
