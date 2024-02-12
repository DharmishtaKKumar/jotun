/**
 * File :resources.js
 * Description: resources card component
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
*/

import React, { useState, memo } from 'react';
import { View, Text, TouchableOpacity, ImageBackground } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import { Chip } from '../Other';

export default memo(ResourcesCard);
function ResourcesCard(props) {

    // useState variables
    const [isFavorite, setIsFavorite] = useState(false);

    // Function - handling favorite
    const _handleFavourite = () => {
        setIsFavorite(!isFavorite);
    }

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            onPress={() => props.onPress()}
            style={[Styles.width156]}>
            <ImageBackground source={require('../../../Assets/images/resource1.png')}
                style={[Styles.width156, Styles.height140, Styles.spaceBetween]}
                imageStyle={[Styles.borderRadius4]}>

                {/* new tag */}
                <Chip type={3}
                    item={'New'}
                    chipStyle={[Styles.alignSelfFlexStart, Styles.top10, Styles.left10]}
                    isDisabled={true} />

                <View style={[Styles.backgroundColorBlur, Styles.activeZIndex, Styles.heightWidth24, Styles.alignSelfFlexEnd, Styles.right6, Styles.bottom6, Styles.borderRadius4]} />
                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                    onPress={() => _handleFavourite()}
                    style={[Styles.position, Styles.alignSelfFlexEnd, Styles.padding4, Styles.right6, Styles.bottom6, Styles.activeZIndex99]}>
                    <Icon name={isFavorite == true ? 'favorites-fill' : 'favorites'}
                        size={CONSTANTS.Width16}
                        color={isFavorite == true ? COLORS.LOGO_YELLOW : COLORS.WHITE} />
                </TouchableOpacity>
            </ImageBackground>

            <View style={[Styles.marginTop16, Styles.marginBottom8, Styles.height32]}>
                <Text style={[Styles.playfairDisplayRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}
                    numberOfLines={2}>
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
        </TouchableOpacity>
    )
}