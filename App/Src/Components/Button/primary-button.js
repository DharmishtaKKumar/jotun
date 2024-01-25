
/**
 * File :primary-button.js
 * Description: primary button component
 * Author URI : https://evoquins.com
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
            style={[Styles.height48, Styles.borderRadius48, Styles.backgroundColorLogoBlue, Styles.alignItemsCenter, Styles.justifyCenter]}
            onPress={() => props.onPress()}
            disabled={props.isDisabled}>
            {(props.loading) ?
                <View>
                    <ActivityIndicator color={COLORS.WHITE} size={'small'} />
                </View>
                :
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => props.onPress()}
                    disabled={props.isDisabled}>
                    <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.lineHeight16,Styles.colorWhite]}>
                        {props.label}
                    </Text>
                </TouchableOpacity>
            }
        </TouchableOpacity>
    )
}


// default prop handle
PrimaryButton.defaultProps = {
    isDisabled: false
}
