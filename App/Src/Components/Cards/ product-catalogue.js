
/**
 * File : product-catalogue.js
 * Description: product catalogue card
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */

import React, { Fragment, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Image, I18nManager } from 'react-native';

// manual import 
import { Styles, CONSTANTS, COLORS } from '../../../Theme';

export default function ProductCatalogueCard(props) {
    // useState variables
    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    // function handle selection 
    function _handleSelect(data) {
        props.onSelect(data);
    }

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            style={[Styles.width156, Styles.backgroundColorWhite, Styles.borderRadius8, Styles.marginBottom16]}
            onPress={() => _handleSelect(data)}>
            <View style={[Styles.fullWidth, Styles.height88, Styles.center, Styles.borderTopLeftRadius8, Styles.borderTopRightRadius8, { backgroundColor: '#EDEDED' }]}>
                <Image source={data?.image}
                    resizeMode={'contain'}
                    style={[Styles.heightWidth64]} />

                <View style={[Styles.position, Styles.top8, { left: CONSTANTS.Width8 }, Styles.paddingHorizontal4, Styles.borderRadius10, Styles.backgroundColorIsabelline]}>
                    <Text style={[Styles.notoSansRegular, Styles.fontSize8, Styles.lineHeight12, Styles.colorRaisinBlack]}>
                        {data?.category}
                    </Text>
                </View>
            </View>

            <View style={[Styles.padding8, Styles.paddingBottom12]}>
                <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkGrey, Styles.marginBottom4]}>
                    Topcoat
                </Text>

                <Text style={[Styles.playfairDisplayMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorRaisinBlack, Styles.marginBottom12]}>
                    {data?.name}
                </Text>

                <View style={[Styles.rowCenter]}>
                    <View style={[Styles.heightWidth20, Styles.backgroundColorLogoYellow, Styles.center, Styles.borderRadius4, Styles.marginRight6]}>
                        <Icon name={'arrow-left'}
                            size={CONSTANTS.Width16}
                            color={COLORS.BLACK}
                            style={[Styles.transForm180]} />
                    </View>

                    <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.colorPrimary]}>
                        View Details
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    )
}
