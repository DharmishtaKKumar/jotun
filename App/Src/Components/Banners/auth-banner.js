

/**
 * File : auth-banner.js
 * Description: auth banner component for login flow
 * Author URI : https://evoquins.com
 * Integrations:NA
 * Version:1.1
 */


import React, { Fragment } from 'react';
import { View, Text, Image } from 'react-native';

// manual import
import { CONSTANTS, Styles, COLORS } from '../../../Theme';
import { TouchableOpacity } from 'react-native-gesture-handler';

export default function AuthBanner(props) {
    return (
        <View style={[Styles.backgroundColorPrimary, Styles.padding16]}>

            <View style={[Styles.row, Styles.alignItemsCenter]}>
                {/* back button */}
                <TouchableOpacity onPress={null}>
                    <Icon name={'arrow'}
                        size={CONSTANTS.Width24}
                        color={COLORS.WHITE} />
                </TouchableOpacity>

                {/* logo */}
                <View style={[Styles.width127, Styles.height37, Styles.marginLeft77]}>
                    <Image source={require('../../../Assets/images/logo.png')}
                        resizeMode={'contain'}
                        style={[Styles.fullHeight, Styles.fullWidth]} />
                </View>
            </View>

            {/* auth banner title */}
            <Text style={[Styles.playfairDisplayBold, Styles.fontSize24, Styles.lineHeight36, Styles.colorWhite, Styles.marginTop98]}>
                {props.bannerTitle}
            </Text>
        </View>
    )
}
