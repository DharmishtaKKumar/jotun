/**
 * File : product-card.js
 * Description: product card
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version:1.1
*/

import React, { useState, Fragment, useEffect, memo } from 'react';
import { View, Text, TouchableOpacity, ImageBackground, Image } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import { PrimaryButton } from '../Button';

export default memo(ProductCard);
function ProductCard(props) {
    return (
        <View style={[Styles.row, Styles.backgroundColorVistaWhite, Styles.padding8, Styles.borderRadius16, Styles.marginBottom8]}>
            <View style={[Styles.width80, Styles.height88, Styles.borderRadius8, Styles.backgroundColorWhite, Styles.marginRight8, Styles.center]}>
                <Image source={{ uri: props.data.product_image }}
                    resizeMode={'contain'}
                    style={[Styles.Width64, Styles.height75]} />
            </View>
            <View style={[Styles.flexOne]}>
                <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight16, Styles.colorDarkJungleGreen, Styles.paddingBottom8, Styles.textAlignLeft]}>
                    {props.data.name}
                </Text>
                <Text style={[Styles.flexOne, Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignLeft]}>
                    {props.data.description}
                </Text>
            </View>
        </View>
    )
}