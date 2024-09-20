/**
 * File :news.js
 * Description: news card component
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version:1.1
*/

import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, I18nManager } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import { Chip } from '../Other';

export default function NewsCard(props) {

    // useState variables
    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            onPress={() => props.onPress(data.news_id)}
            style={[Styles.flexOne, Styles.borderWidth2, Styles.borderColorMercury, Styles.borderRadius8, Styles.padding4, Styles.paddingBottom8]}>
            <Image source={{ uri: data.thumbnail_url }}
                resizeMode={'contain'}
                style={[Styles.fullWidth, Styles.height90, Styles.borderRadius4]} />

            <View style={[Styles.alignSelfFlexStart, Styles.marginTop6, Styles.marginBottom4]}>
                <Chip type={4}
                    item={data.news_category}
                    isDisabled={true} />
            </View>

            <View style={[Styles.row]}>
                <Text style={[ Styles.playfairDisplayRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}
                    numberOfLines={3}
                    ellipsizeMode={'tail'}>
                    {data.title}
                </Text>
            </View>
        </TouchableOpacity>
    )
}