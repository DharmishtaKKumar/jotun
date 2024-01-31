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
    
    return (
        <View style={[Styles.row, Styles.alignItemsCenter, Styles.padding16, Styles.backgroundColorPrimary]}>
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
    )
}