/**
 * File :resources.js
 * Description: resources card component
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
*/

import React, { useState, memo, useEffect } from 'react';
import { View, Text, TouchableOpacity, ImageBackground } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import { Chip } from '../Other';
import { I18n } from '../../../Navigator/router';

export default memo(ResourcesCard);
function ResourcesCard(props) {

    // useState variables
    const [data, setData] = useState(props.data);
    const [type, setType] = useState(props.type);
    const [active, setActive] = useState(props.favoriteDisable);

    // initial set data
    useEffect(() => {
        setData(props.data);
        setType(props.type);
    }, [props.data]);


    // Function - handling favorite
    const _handleFavorite = (data) => {
        setActive(false);
        props.onPressFavorite(1, data, props.id);
    }

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            onPress={() => props.onPress(data.course_id)}
            style={[Styles.width156,  props.type ==1 &&[Styles.backgroundColorWhite, Styles.borderRadius8,Styles.paddingBottom16]]}>
            <ImageBackground source={{ uri: data.thumbnail_url }}
                style={[Styles.width156, Styles.height140, Styles.spaceBetween]}
                imageStyle={[Styles.borderRadius4]}>

                {/* new tag */}
                {
                    (type == 1) ?
                        <Chip type={3}
                            item={I18n.t(data.status_text == 'Completed' ? 'completed' : data.status_text == 'In progress' ? 'in_progress' : 'new')}
                            chipStyle={[Styles.alignSelfFlexStart, Styles.borderRadius4, Styles.top10, Styles.left10, Styles.maxWidth114, (data.status_text == "Completed") ? Styles.backgroundColorCaribbeanGreen : data.status_text == "In progress" ? Styles.backgroundColorNeonBlue : Styles.backgroundColorMaximumYellowreD]}
                            isDisabled={true} />
                        :
                        <View />
                }


                <View style={[ Styles.activeZIndex, Styles.heightWidth24, Styles.alignSelfFlexEnd, Styles.right6, Styles.bottom6, Styles.borderRadius4]} />

                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    disabled={active}
                    onPress={() => _handleFavorite(data)}
                    style={[Styles.position, Styles.alignSelfFlexEnd, Styles.padding4, Styles.right6, Styles.bottom6, Styles.activeZIndex99]}>
                    <Icon name={(data.is_favourite == true || type == 2) ? 'favorites-fill' : 'pin-star'}
                        size={CONSTANTS.Width16}
                        color={(data.is_favourite == true || type == 2) ? COLORS.LOGO_YELLOW : COLORS.WHITE} />
                </TouchableOpacity>

            </ImageBackground>

            <View style={[Styles.marginTop16, Styles.marginBottom8, Styles.height32, Styles.paddingHorizontal8]}>
                <Text style={[Styles.playfairDisplayRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}
                    numberOfLines={2}>
                    {data.name}
                </Text>
            </View>

            <View style={[Styles.row, Styles.alignItemsCenter,Styles.paddingHorizontal8]}>
                <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight12, Styles.colorDavyGrey]}>
                    {data.modules} {(data.modules == 1) ? I18n.t('card_units') : I18n.t('card_units_plular')}
                </Text>

                <View style={[Styles.heightWidth4, Styles.marginHorizontal4, Styles.backgroundColorDavyGrey, Styles.borderRadius4]} />

                <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight12, Styles.colorDavyGrey]}>
                    {data.duration_in_text}
                </Text>
            </View>
        </TouchableOpacity>
    )
}