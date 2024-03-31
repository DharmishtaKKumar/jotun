/**
 * File :navigation.js
 * Description: navbar component
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
*/

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';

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
        <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.padding16, Styles.backgroundColorPrimary]}>
            <View style={[Styles.row, Styles.alignItemsCenter]}>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.marginRight8]}
                    onPress={() => _handleGoBack()}>
                    <Icon name={'arrow-left'}
                        size={CONSTANTS.Width24}
                        color={COLORS.WHITE} />
                </TouchableOpacity>

                <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize14, Styles.lineHeight14, Styles.colorWhite]}>
                    {props.title}
                </Text>
            </View>

            <View style={[Styles.row, Styles.alignItemsCenter]}>
                {
                    props.isFavorite && (
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                            style={[Styles.row, Styles.alignItemsCenter, Styles.marginRight8]}
                            onPress={() => _handleNavigation('favorites')}>
                            <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize14, Styles.lineHeight14, Styles.colorWhite]}>
                                favorites
                            </Text>
                            <Icon name={'favorites'}
                                size={CONSTANTS.Width16}
                                color={COLORS.WHITE}
                                style={[Styles.marginLeft8]} />
                        </TouchableOpacity>
                    )
                }
            </View>
        </View>
    )
}