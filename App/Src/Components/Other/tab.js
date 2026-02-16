/**
 * File :tab.js
 * Description: tab component
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version:1.1
*/

import React, { useEffect } from 'react';
import { Text, TouchableOpacity } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';

export default function Tab(props) {

    // Function - handling chip press
    const _handlePress = () => {
        if (props.isDisabled != true) {
            props.onPress && props.onPress();
        }
    }

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            disabled={props.isDisabled}
            style={[Styles.row, Styles.alignItemsCenter, Styles.paddingHorizontal12, Styles.paddingVertical8, props.type == 5 ? Styles.borderRadius72 : Styles.borderRadius4,
            (props.type == 1 || props.type == 5) && [Styles.marginLeft8, (props.isActive ? [{ backgroundColor: props.background_color }, props.is_border == true && [Styles.borderWidth2, Styles.borderColorPalePeach]] : [props.is_border && [Styles.borderWidth2, Styles.borderColorDarkPastelBlue]])],        // notifications, FAQ, profile screens
            props.type == 2 && [Styles.marginRight8, Styles.paddingVertical10, (props.isActive ? [{ backgroundColor: props.background_color }] : [Styles.borderWidth2, Styles.borderColorDarkPastelBlue])],        // favorite courses, jotun news, redemption request screens
            props.type == 3 && [Styles.padding8, (props.isActive && { backgroundColor: props.background_color })],       // course details, resource tab in learn screen
            props.type == 4 && [Styles.marginRight8, Styles.paddingVertical10, (props.isActive && [{ backgroundColor: props.background_color }])],
            props.chipStyle && props.chipStyle]}
            onPress={() => _handlePress()}>
            {
                props.icon && (
                    <Icon name={props.icon}
                        size={CONSTANTS.Width12}
                        color={props.isActive ? COLORS.WHITE : COLORS.BALTIC_SEA_DARK}
                        style={[Styles.marginRight4]} />
                )
            }

            <Text style={[(props.type == 1 || props.type == 3) && [Styles.notoSansSemiBold, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen],        // notifications, FAQ, profile screens
            (props.type == 2 || props.type == 4) && [Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight17, (props.isActive ? [Styles.colorWhite] : [Styles.colorDarkJungleGreen])],
            props.textStyle && props.textStyle]}        // any extra styling
            >
                {props.item}
            </Text>
        </TouchableOpacity>
    )
}