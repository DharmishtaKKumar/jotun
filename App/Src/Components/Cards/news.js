/**
 * File :news.js
 * Description: news card component
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version:1.1
*/

import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';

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
            onPress={() => props.onPress(data.id)}
            style={[Styles.flexOne, Styles.borderWidth1, Styles.borderColorMercury, Styles.borderRadius8, Styles.padding4, Styles.paddingBottom8]}>
            <Image source={data.image}
                resizeMode={'contain'}
                style={[Styles.fullWidth, Styles.height90, Styles.borderRadius4]} />

            <View style={[Styles.alignSelfFlexStart, Styles.marginTop6, Styles.marginBottom4]}>
                <Chip type={4}
                    item={data.type}
                    isDisabled={true} />
            </View>

            <Text style={[Styles.playfairDisplayRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}
                numberOfLines={3}
                ellipsizeMode={'tail'}>
                {data.title}
            </Text>
        </TouchableOpacity>
    )
}