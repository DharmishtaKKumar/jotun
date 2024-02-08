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
    const handlePress = () => {
        if (props.isDisabled != true) {
            props.onPress && props.onPress();
        }
    }

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            disabled={props.isDisabled}
            // style={[Styles.row, Styles.alignItemsCenter, Styles.borderRadius20,
            style={[Styles.row, Styles.alignItemsCenter, Styles.borderRadius48,
            props.type == 1 && [Styles.backgroundColorPeriwinkleGrey, props.icon ? [Styles.padding6, Styles.marginRight8] : [Styles.paddingHorizontal6, Styles.paddingVertical4, Styles.marginRight4]],
            props.type == 2 && [Styles.padding8, Styles.marginRight8, props.isActive ? [Styles.backgroundColorPalePeach] : [Styles.borderWidth1, Styles.borderColorDarkPastelBlue]],
            props.type == 3 && [Styles.padding8, Styles.marginRight8, props.isActive ? [Styles.backgroundColorLogoRed] : [Styles.borderWidth1, Styles.borderColorDarkPastelBlue]]
            ]}
            onPress={() => handlePress()}>
            {
                props.icon && (
                    <Icon name={props.icon}
                        size={CONSTANTS.Width12}
                        color={props.isActive ? COLORS.WHITE : COLORS.BALTIC_SEA_DARK}
                        style={[Styles.marginRight4]} />
                )
            }

            <Text style={[Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen,
            props.type == 1 && [Styles.notoSansRegular],
            props.type == 2 && [Styles.notoSansMedium],
            props.type == 3 && [Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight16, props.isActive ? Styles.colorWhite : Styles.colorDarkJungleGreen]
            ]}>
                {props.item}
            </Text>
        </TouchableOpacity>
    )
}