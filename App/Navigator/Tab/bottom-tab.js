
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
const ICONS = ['home', 'scan', 'up-skill', 'profile'];
const LABELS = ['home', 'scan', 'training', 'profile'];

export default function TabElement({ icon, label, isFocused, showBadge }) {
    const MESSAGES_COUNT = useSelector((state) => state.Reducer.UNREAD_MESSAGES_COUNT);

    return (
        <View style={[Styles.alignItemsCenter, Styles.flexOne]}>

            {/* Icon */}
            <Icon
                name={icon}
                size={CONSTANTS.Width24}
                color={isFocused ? COLORS.NAVY : '#808080'}
            />

            {/* Label */}
            <View>
                <Text
                    style={[
                        Styles.fontSize12,
                        Styles.lineHeight20,
                        isFocused
                            ? [{ color: COLORS.NAVY }, Styles.notoSansBold]
                            : [{ color: '#808080' }, Styles.notoSansRegular],
                    ]}
                    numberOfLines={1}
                >
                    {label}
                </Text>
            </View>

            {/* Active border */}
            <View
                style={[
                    Styles.height2,
                    Styles.fullWidth,
                    Styles.backgroundColorLogoRed,
                    Styles.marginTop4,
                    Styles.borderBottomRightRadius8,
                    Styles.borderBottomLeftRadius8,
                    isFocused ? Styles.opacity100 : Styles.opacity0,
                ]}
            />

            {/* Badge (only for training/chat if needed) */}
            {showBadge && MESSAGES_COUNT > 0 && (
                <View
                    style={[
                        Styles.heightWidth20,
                        Styles.center,
                        Styles.borderRadius20,
                        Styles.backgroundColorLogoRed,
                        Styles.position,
                        { right: -CONSTANTS.Width10, top: -CONSTANTS.Width10 },
                    ]}
                >
                    <Text style={[Styles.notoSansBold, Styles.fontSize12, Styles.colorWhite]}>
                        {MESSAGES_COUNT > 9 ? '9+' : MESSAGES_COUNT}
                    </Text>
                </View>
            )}
        </View>
    );
}
