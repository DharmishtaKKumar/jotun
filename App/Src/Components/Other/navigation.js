/**
 * File :navigation.js
 * Description: navbar component
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
*/

import React from 'react';
import { View, Text, TouchableOpacity, I18nManager } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import { I18n } from '../../../Navigator/router';

export default function CustomNavigation(props) {

    // navigation variable
    const navigation = useNavigation();

    // handling back button
    const _handleGoBack = () => {
        navigation.goBack();
    }

    // handling back button
    const _handleNavigation = (nav_id) => {
        navigation.navigate(nav_id);
    }

    return (
        <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.padding16, Styles.backgroundColorNavyBlue]}>
            <View style={[Styles.row, Styles.alignItemsCenter]}>
                {
                    props.back_navigation == true &&
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        style={[Styles.marginRight8]}
                        onPress={() => _handleGoBack()}>
                        <Icon name={'arrow-left'}
                            size={CONSTANTS.Width24}
                            color={COLORS.WHITE}
                            style={[I18nManager.isRTL && [Styles.transForm180]]} />
                    </TouchableOpacity>
                }

                <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize14, (I18nManager.isRTL ? Styles.lineHeight22 : Styles.lineHeight14), Styles.colorWhite]}>
                    {props.title}
                </Text>
            </View>

            <View style={[Styles.row, Styles.alignItemsCenter]}>
                {
                    props.isFavorite && (
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.row, Styles.alignItemsCenter, Styles.marginRight8]}
                            onPress={() => _handleNavigation('favorites')}>
                            <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize14, (I18nManager.isRTL ? Styles.lineHeight22 : Styles.lineHeight14), Styles.colorWhite]}>
                                {I18n.t('view_favorites')}
                            </Text>
                        </TouchableOpacity>
                    )
                }
            </View>
        </View>
    )
}