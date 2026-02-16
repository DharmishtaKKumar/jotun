/**
 * File :chip.js
 * Description: chip component
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
*/

import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';

export default function Chip(props) {

    // Function - handling chip press
    const _handlePress = () => {
        if (props.isDisabled != true) {
            props.onPress && props.onPress();
        }
    }

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            disabled={props.isDisabled}
            style={[Styles.row, Styles.alignItemsCenter, Styles.borderRadius20, Styles.backgroundColorPeriwinkleGrey,
            props.type == 1 && [Styles.paddingHorizontal6, Styles.paddingVertical4, Styles.marginRight4],     // video component
            props.type == 2 && [Styles.padding6, Styles.marginRight8],      // search screen
            props.type == 3 && [Styles.paddingVertical4, Styles.paddingHorizontal16, Styles.backgroundColorLogoYellow],      // resource card
            props.type == 4 && [Styles.padding4, Styles.backgroundColorCromeYellow],        // news card
            props.type == 5 && [Styles.padding8],       // quiz card
            props.chipStyle && props.chipStyle]}        // any extra styling
            onPress={() => _handlePress()}>
            {
                props.icon && (
                    <Icon name={props.icon}
                        size={CONSTANTS.Width12}
                        color={COLORS.BALTIC_SEA_DARK}
                        style={[Styles.marginRight4]} />
                )
            }

            <Text numberOfLines={1} ellipsizeMode="tail"
            style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight10, Styles.colorDarkJungleGreen,
            props.type == 3 && [Styles.fontSize12, Styles.lineHeight17, Styles.colorWhite],      // resource card
            props.type == 4 && [Styles.colorWhite],         // news card
            props.type == 5 && [Styles.notoSansSemiBold],       // quiz card
            props.textStyle && props.textStyle]}        // any extra styling
            >
                {props.item}
            </Text>
        </TouchableOpacity>
    )
}