
/*
 *   File : bottom-tab.js
 *   Author URI : https://evoqins.com
 *   Description : bottom tab file for app
 *   Integrations :
 *   Version : v1.1
 */

import React from 'react';
import { useSelector } from 'react-redux';
import { View, Text } from 'react-native';


// manual import
import { COLORS, CONSTANTS, Styles } from '../../Theme';
import { I18n } from '../router';
const ICONS = ['home', 'chat', 'up-skill', 'profile'];
const LABELS = ['home', 'chat', 'training', 'profile'];

export default function TabElement(props) {

        // redux variable
    const MESSAGES_COUNT = useSelector((state) => state.Reducer.UNREAD_MESSAGES_COUNT);

    return (
        <View style={[Styles.alignItemsCenter, Styles.flexOne]}>
            {/* Icon */}
            <Icon name={ICONS[props.index]}
                size={CONSTANTS.Width24}
                color={(props.isFocused) ? COLORS.NAVY : '#808080'} />

            {/* name */}
            <View>
                <Text style={[Styles.fontSize12, Styles.lineHeight20, (props.isFocused) ? [{ color: COLORS.NAVY }, Styles.notoSansBold] : [{ color: '#808080' }, Styles.notoSansRegular]]}
                    numberOfLines={1}>
                    {I18n.t(LABELS[props.index])}
                </Text>

            </View>
            {/* active border */}
                 <View style={[Styles.height2, Styles.fullWidth, Styles.backgroundColorLogoRed, Styles.marginTop4, Styles.borderBottomRightRadius8, Styles.borderBottomLeftRadius8, (props.isFocused) ? Styles.opacity100 : Styles.opacity0]} />
  {
                (props.index == 1 && MESSAGES_COUNT > 0) && (
                    <View style={[Styles.heightWidth20, Styles.center, Styles.borderRadius20, Styles.backgroundColorLogoRed, Styles.position, { right: -CONSTANTS.Width10, top: -CONSTANTS.Width10 }]}>
                        <Text style={[Styles.notoSansBold, Styles.fontSize12, Styles.colorWhite]}>
                            {MESSAGES_COUNT > 9 ? '9+' : MESSAGES_COUNT}
                        </Text>
                    </View>
                )
            }
        </View>
    )
}