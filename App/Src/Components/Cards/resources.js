/**
 * File :resources.js
 * Description: resources card component
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
*/

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';

export default function ResourcesCard(props) {
    return (
        <View style={[Styles.width156]}>
            <Image source={require('../../../Assets/images/resource1.png')}
                style={[Styles.width156, Styles.height140, Styles.borderRadius6]}
                resizeMode={'contain'} />

            <View style={[Styles.marginTop16, Styles.marginBottom8]}>
                <Text style={[Styles.playfairDisplayRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                    Sales training: Practical sales techniques.
                </Text>
            </View>

            <View style={[Styles.row, Styles.alignItemsCenter]}>
                <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight12, Styles.colorDavyGrey]}>
                    14 sections
                </Text>

                <View style={[Styles.heightWidth4, Styles.marginHorizontal4, Styles.backgroundColorDavyGrey, Styles.borderRadius4]} />

                <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight12, Styles.colorDavyGrey]}>
                    4 hours
                </Text>
            </View>

            {/* new tag */}
            <View style={[Styles.paddingVertical4, Styles.paddingHorizontal16, Styles.borderRadius16, Styles.backgroundColorLogoYellow, Styles.position, Styles.top10, Styles.left10]}>
                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorWhite]}>
                    New
                </Text>
            </View>
            
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.position, Styles.right6, Styles.top110, Styles.borderRadius4, Styles.padding4]}>
                <Icon name={'favorites'}
                    size={CONSTANTS.Width16}
                    color={COLORS.WHITE} />
            </TouchableOpacity>
        </View>
    )
}