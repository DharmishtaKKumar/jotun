/**
 * File :gift.js
 * Description: gift card component
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
*/

import React, { memo, useState, useEffect } from 'react';
import { View, Text, ImageBackground, Image } from 'react-native';

// manual imports
import {  CONSTANTS, Styles } from '../../../Theme';
import { TouchableOpacity } from 'react-native';

export default memo(GiftCard);
function GiftCard(props) {
    // useState variables
    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    //Function to handle the detail 
    const _handleDetail = (id) => {
        props.onPress(id)
    }

    return (

        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity} style={[Styles.backgroundColorBlueChalk, Styles.borderRadius16, Styles.borderWidth1, Styles.borderColorGainsBoro]}
            onPress={() => _handleDetail(data.brand_id)}>


            <ImageBackground
                source={{ uri: data.brand_image }}
                style={[Styles.height93, Styles.width327, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}
                imageStyle={[Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}

            />

            <Image source={{ uri: data.brand_logo }}
                resizeMode="contain"
                style={[Styles.heightWidth48, Styles.borderRadius48, Styles.marginTopMinus24, Styles.marginLeft16]} />

            <View style={[Styles.paddingHorizontal16, Styles.paddingTop32]}>
                <Text style={[Styles.fontSize14, Styles.lineHeight17, Styles.playfairDisplayMedium, Styles.colorRaisinBlack]}
                    numberOfLines={2}>
                    {data.description}
                </Text>
                <View style={[Styles.alignSelfFlexStart, Styles.marginBottom12]}>
                    <View style={[Styles.marginTop12, Styles.borderRadius16, Styles.rowCenter, Styles.paddingHorizontal8, Styles.paddingVertical6, Styles.backgroundColorSpanishYellow]}>
                        <Image source={require('../../../Assets/images/lit.png')}
                            resizeMode="contain"
                            style={[Styles.heightWidth16]} />
                        <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.notoSansBold, Styles.colorWhite]}>
                            {data.points}{' '}<Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.notoSansRegular, Styles.colorWhite]}>
                                Redeemable points
                            </Text>
                        </Text>
                    </View>
                </View>
            </View>

        </TouchableOpacity>
    )
}