/**
 * File :video.js
 * Description: video card component
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
*/

import React, { useState, memo, useEffect } from 'react';
import { View, Text, TouchableOpacity, ImageBackground, Image } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import { Chip } from '../Other';

export default memo(VideoCard);
function VideoCard(props) {

    // useState variables
    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    // Function - handling favorite
    const _handleFavorite = () => {
        props.onPressFavorite();
    }

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            onPress={() => props.onPress()}
            style={[Styles.fullWidth, Styles.borderRadius16, Styles.backgroundColorTitanWhite]}>
            <ImageBackground source={require('../../../Assets/images/resource1.png')}
                style={[Styles.fullWidth, Styles.height149, Styles.borderRadius16, Styles.center]}
                imageStyle={[Styles.borderRadius6]}>
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => props.onPress()}
                    style={[Styles.backgroundColorWhite, Styles.padding16, Styles.borderRadius32]}>
                    <Icon name={'play'}
                        size={CONSTANTS.Width12}
                        color={COLORS.LOGO_RED} />
                </TouchableOpacity>

                <View style={[Styles.backgroundColorBlur, Styles.position, Styles.activeZIndex, Styles.heightWidth24, Styles.alignSelfFlexEnd, Styles.right6, Styles.bottom6, Styles.borderRadius4]} />
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => _handleFavorite()}
                    style={[Styles.position, Styles.alignSelfFlexEnd, Styles.padding4, Styles.right6, Styles.bottom6, Styles.activeZIndex99]}>
                    <Icon name={data.is_favorite == true ? 'favorites-fill' : 'favorites'}
                        size={CONSTANTS.Width16}
                        color={data.is_favorite == true ? COLORS.LOGO_YELLOW : COLORS.WHITE} />
                </TouchableOpacity>
            </ImageBackground>

            <View style={[Styles.paddingTop12, Styles.paddingBottom16, Styles.paddingHorizontal16]}>
                <Text style={[Styles.playfairDisplayMedium, Styles.fontSize14, Styles.lineHeight18, Styles.colorDarkJungleGreen]}>
                    Learn about Jotun interior paints
                </Text>

                <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom12, Styles.marginTop8, Styles.flexWrap]}>
                    {
                        ['Paints', 'Interior', 'Interior wall paints'].map((item, index) => {
                            return (
                                <Chip key={index}
                                    type={1}
                                    item={item}
                                    isDisabled={true} />
                            )
                        })
                    }
                </View>

                <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween]}>
                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDavyGrey]}>
                            Watch points
                        </Text>

                        <Image source={require('../../../Assets/images/lit.png')}
                            style={[Styles.heightWidth16, Styles.marginLeft4]}
                            resizeMode={'contain'} />
                        <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.colorDarkJungleGreen]}>
                            50 <Text style={[Styles.notoSansRegular, Styles.fontSize12]}>points</Text>
                        </Text>
                    </View>

                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                        <Icon name={'play-circle'}
                            size={CONSTANTS.Width16}
                            color={COLORS.BALTIC_SEA_DARK}
                            style={[Styles.marginRight4]} />

                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDavyGrey]}>
                            2 min
                        </Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    )
}