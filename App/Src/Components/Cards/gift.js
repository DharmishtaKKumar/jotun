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
import { CONSTANTS, Styles } from '../../../Theme';
import { TouchableOpacity } from 'react-native';
import { I18n } from '../../../Navigator/router';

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

        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity} style={[Styles.backgroundColorIsabelline, Styles.borderRadius16, Styles.borderWidth1, Styles.borderColorGainsBoroLight]}
            onPress={() => _handleDetail(data.brand_id)}>

            <ImageBackground
                source={{ uri: data.cover_image }}
                style={[Styles.height93, Styles.width327, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}
                imageStyle={[Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}

            />

            <Image source={{ uri: data.logo }}
                resizeMode="contain"
                style={[Styles.heightWidth48, Styles.borderRadius48, Styles.marginTopMinus24, Styles.marginLeft16]} />

            <View style={[Styles.paddingHorizontal16, Styles.paddingTop10]}>
                <Text style={[Styles.fontSize14, Styles.lineHeight17, Styles.playfairDisplayMedium, Styles.colorRaisinBlack]}
                    numberOfLines={2}>
                    {data.title}
                </Text>
                <View style={[Styles.alignSelfFlexStart, Styles.marginBottom12]}>
                    <View style={[Styles.marginTop12, Styles.borderRadius16, Styles.paddingHorizontal8, Styles.paddingVertical6, Styles.backgroundColorSpanishYellow]}>
                        <View style={[Styles.rowCenter, Styles.alignSelfCenter]}>
                            <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.notoSansRegular, Styles.colorWhite]}>
                               {I18n.t('min_redeemable_point')} {' '}
                            </Text>
                            <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.notoSansBold, Styles.colorWhite, Styles.paddkingTop4]}>
                                {data.min_points_required}{' '}
                            </Text>
                            {/* <Image source={require('../../../Assets/images/lit.png')}
                                resizeMode="contain"
                                style={[Styles.heightWidth16]} /> */}
                        </View>

                    </View>
                </View>
            </View>

        </TouchableOpacity>
    )
}