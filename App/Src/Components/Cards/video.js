/**
 * File :video.js
 * Description: video card component
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
*/

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ImageBackground, Image } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';

export default function VideoCard(props) {

    // useState variables
    const [isFavorite, setIsFavorite] = useState(false);

    // Function - handling favorite
    const _handleFavourite = () => {
        setIsFavorite(!isFavorite);
    }

    return (
        <View style={[Styles.fullWidth, Styles.borderRadius16, Styles.backgroundColorTitanWhite]}>
            <ImageBackground source={require('../../../Assets/images/resource1.png')}
                style={[Styles.fullWidth, Styles.height149, Styles.borderRadius16, Styles.center]}
                imageStyle={[Styles.borderRadius6]}>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    style={[Styles.backgroundColorWhite, Styles.padding16, Styles.borderRadius32]}>
                    <Icon name={'play'}
                        size={CONSTANTS.Width12}
                        color={COLORS.LOGO_RED} />
                </TouchableOpacity>

                <View style={[Styles.backgroundColorBlur, Styles.position, Styles.activeZIndex, Styles.heightWidth24, Styles.alignSelfFlexEnd, Styles.right6, Styles.bottom6, Styles.borderRadius4]} />
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => _handleFavourite()}
                    style={[Styles.position, Styles.alignSelfFlexEnd, Styles.padding4, Styles.right6, Styles.bottom6, Styles.activeZIndex99]}>
                    <Icon name={'favorites'}        // TODO -  needs to change the icon also
                        size={CONSTANTS.Width16}
                        color={isFavorite == true ? COLORS.LOGO_RED : COLORS.WHITE} />
                </TouchableOpacity>
            </ImageBackground>

            <View style={[Styles.paddingTop12, Styles.paddingBottom16, Styles.paddingHorizontal16]}>
                <Text style={[Styles.playfairDisplayMedium, Styles.fontSize14, Styles.lineHeight18, Styles.colorDarkJungleGreen]}>
                    Learn about Jotun interior paints
                </Text>

                <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop8, Styles.marginBottom12]}>
                    {
                        ['Paints', 'Interior', 'Interior wall paints'].map((item, index) => {
                            return (
                                <View key={index}
                                    style={[Styles.paddingHorizontal6, Styles.paddingVertical4, Styles.borderRadius20, Styles.backgroundColorPeriwinkleGrey, Styles.marginRight4]}>
                                    <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                                        {item}
                                    </Text>
                                </View>
                            )
                        })
                    }
                </View>

                <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween]}>
                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDavyGrey]}>
                            Watch points
                        </Text>

                        <Image source={require('../../../Assets/images/lit.png')}
                            style={[Styles.heightWidth16, Styles.marginLeft4]}
                            resizeMode={'contain'} />
                        <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen]}>
                            50 <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17]}>points</Text>
                        </Text>
                    </View>

                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                        <Icon name={'play-circle'}
                            size={CONSTANTS.Width16}
                            color={COLORS.BALTIC_SEA_DARK}
                            style={[Styles.marginRight4]} />

                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDavyGrey]}>
                            2 min
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    )
}