/**
 * File :secondary-button.js
 * Description: secondary button component
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */


import React from "react";
import { View, Text, TouchableOpacity, ActivityIndicator, Image } from "react-native";

// manual import
import { Styles, COLORS, CONSTANTS } from "../../../Theme";

export default function SocialLoginButton(props) {
    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            style={[Styles.height48, Styles.borderRadius48, Styles.alignItemsCenter, Styles.justifyCenter, Styles.backgroundColorWhite, Styles.borderWidth3, Styles.borderColorMercury]}
            onPress={() => props.onPress()}
            disabled={props.isDisabled || props.loading}>
            {(props.loading) ?
                <ActivityIndicator color={COLORS.WHITE} size={'small'} />
                :
                <View style={[Styles.row, Styles.alignItemsCenter]}>
                    <Image source={props.imageSource}
                        resizeMode={'contain'}
                        style={[Styles.heightWidth24, Styles.marginRight8]} />

                    <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.lineHeight22, Styles.colorLogoBlue]}>
                        {props.label}
                    </Text>
                </View>
            }
        </TouchableOpacity>
    )
}