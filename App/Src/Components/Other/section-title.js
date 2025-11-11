/**
 * File : section-title.js
 * Description: section title component
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version:1.1
*/

import React, { useState } from 'react';
import { View, TouchableOpacity, Text, I18nManager } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';

export default function SectionTitle(props) {
    return (
        <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter, Styles.marginBottom16, props.sectionStyle && props.sectionStyle]}>
            <Text style={[Styles.playfairDisplayRegular, Styles.fontSize16, (I18nManager.isRTL ? Styles.lineHeight28 : Styles.lineHeight16), Styles.colorDarkJungleGreen]}>
                {props.leftLabel}
            </Text>
            {
                props.rightLabel != null && (
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => props.onPressRightLabel()}>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, (I18nManager.isRTL ? Styles.lineHeight17 :Styles.lineHeight14), Styles.colorBlack, Styles.underLine]}>
                            {props.rightLabel}
                        </Text>
                    </TouchableOpacity>
                )
            }
        </View>
    )
}