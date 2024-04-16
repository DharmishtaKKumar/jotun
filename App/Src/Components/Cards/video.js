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
    const [type, setType] = useState(props.type);

    useEffect(() => {
        console.log('video data ::=>', props.data);
        setData(props.data);
    }, [props.data]);

    useEffect(() => {
        setType(props.type);
    }, [props.type]);

    // Function - handling favorite
    const _handleFavorite = (data) => {
        console.log('favorite data video ::=>', data);
        props.onPressFavorite(2, data, props.id);
    }

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            onPress={() => props.onPress(props.type == 1 ? data.snippet_video_id : data.video_id)}
            style={[Styles.fullWidth, Styles.borderRadius16, Styles.backgroundColorTitanWhite]}>
            <ImageBackground source={{ uri: data.thumbnail_url }}
                style={[Styles.fullWidth, Styles.height149, Styles.borderRadius16, Styles.center]}
                imageStyle={[Styles.borderRadius6]}>

                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => props.onPress(props.type == 1 ? data.snippet_video_id : data.video_id)}
                    style={[Styles.backgroundColorWhite, Styles.padding16, Styles.borderRadius32]}>
                    <Icon name={'play'}
                        size={CONSTANTS.Width12}
                        color={COLORS.LOGO_RED} />
                </TouchableOpacity>

                <View style={[Styles.backgroundColorBlur, Styles.position, Styles.activeZIndex, Styles.heightWidth24, Styles.alignSelfFlexEnd, Styles.right6, Styles.bottom6, Styles.borderRadius4]} />

                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => _handleFavorite(data)}
                    style={[Styles.position, Styles.alignSelfFlexEnd, Styles.padding4, Styles.right6, Styles.bottom6, Styles.activeZIndex99]}>
                    <Icon name={(data.is_favourite == true || type == 2) ? 'favorites-fill' : 'favorites'}
                        size={CONSTANTS.Width16}
                        color={(data.is_favourite == true || type == 2) ? COLORS.LOGO_YELLOW : COLORS.WHITE} />
                </TouchableOpacity>
            </ImageBackground>

            <View style={[Styles.paddingTop12, Styles.paddingBottom16, Styles.paddingHorizontal16]}>
                <Text style={[Styles.playfairDisplayMedium, Styles.fontSize14, Styles.lineHeight18, Styles.colorDarkJungleGreen]}>
                    {data.name}
                </Text>

                {
                    (data.tags != undefined && data.tags.length != 0) && (
                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom12, Styles.marginTop8, Styles.flexWrap]}>
                            {
                                data.tags.map((item, index) => {
                                    return (
                                        <Chip key={index}
                                            type={1}
                                            item={item}
                                            isDisabled={true} />
                                    )
                                })
                            }
                        </View>
                    )
                }

                <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween]}>
                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDavyGrey]}>
                            Watch points
                        </Text>

                        <Image source={require('../../../Assets/images/lit.png')}
                            style={[Styles.heightWidth16, Styles.marginLeft4]}
                            resizeMode={'contain'} />
                        <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.colorDarkJungleGreen]}>
                            {data.points} <Text style={[Styles.notoSansRegular, Styles.fontSize12]}>points</Text>
                        </Text>
                    </View>

                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                        <Icon name={'play-circle'}
                            size={CONSTANTS.Width16}
                            color={COLORS.BALTIC_SEA_DARK}
                            style={[Styles.marginRight4]} />

                        <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDavyGrey]}>
                            {data.duration_in_text}
                        </Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    )
}