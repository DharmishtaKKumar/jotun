
/*
 *   File : bottom-tab.js
 *   Author URI : https://evoqins.com
 *   Description : bottom tab file for app
 *   Integrations :
 *   Version : v1.1
 */

import React from 'react';
import { View, Text } from 'react-native';


// manual import
import { COLORS, CONSTANTS, Styles } from '../../Theme';
import { I18n } from '../router';
const ICONS = ['home', 'chat', 'up-skill', 'profile'];
const LABELS = ['home', 'chat', 'training', 'profile'];

export default function TabElement(props) {
    return (
        <View style={[Styles.alignItemsCenter, Styles.flexOne]}>
            {/* Icon */}
            <Icon name={ICONS[props.index]}
                size={CONSTANTS.Width20}
                color={(props.isFocused) ? COLORS.LOGO_RED : COLORS.DARK_GREY} />

            {/* name */}
            <View style={[Styles.marginTop4]}>
                <Text style={[Styles.fontSize12, Styles.lineHeight20, (props.isFocused) ? [Styles.colorLogoRed, Styles.notoSansBold] : [Styles.colorDarkGrey, Styles.notoSansRegular]]}
                    numberOfLines={1}>
                    {I18n.t(LABELS[props.index])}
                </Text>

            </View>
            {/* active border */}
            <View style={[Styles.height2, Styles.fullWidth, Styles.backgroundColorLogoRed, Styles.marginTop4, Styles.borderBottomRightRadius8, Styles.borderBottomLeftRadius8, (props.isFocused) ? Styles.opacity100 : Styles.opacity0]} />
        </View>
    )
}