/*
 *   File : marketing.js
 *   Author URI : https://evoqins.com
 *   Description : marketing banner component
 *   Integrations : NA
 *   Version : v1.1
 */

import React, { useEffect, useState } from "react";
import { View, Text, ImageBackground, TouchableOpacity, Image } from 'react-native'

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";

export default function MarketingBanner(props) {

    // useState variables
    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    return (

        <ImageBackground source={data.bg_image}
            resizeMode={'contain'}
            style={[Styles.fullWidth, Styles.height138]}>
            <View style={[Styles.height138, Styles.row, Styles.spaceBetween, data.type == 2 && [Styles.rowReverse]]}>
                <View style={[Styles.paddingVertical21, Styles.column, Styles.spaceBetween, data.type == 2 ? [Styles.paddingRight16] : [Styles.paddingLeft16]]}>
                    <View style={[Styles.column]}>
                        <Text style={[Styles.playfairDisplayBold, Styles.fontSize16, Styles.lineHeight16, Styles.colorWhite]}>
                            {data.title}
                        </Text>

                        <View style={[Styles.marginVertical8, data.type != 3 && Styles.width203]}>
                            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorWhite]}>
                                {data.description}
                            </Text>
                        </View>
                    </View>
                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                        onPress={() => props.onPress(data.id)}
                        style={[Styles.padding10, Styles.alignSelfFlexStart, Styles.borderRadius42, Styles.backgroundColorWhite]}>
                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight12, Styles.colorLogoBlue]}>
                            {data.button_text}
                        </Text>
                    </TouchableOpacity>
                </View>

                {
                    (data.type != 3 && data.image != undefined && data.image != null) && (
                        <Image source={data.image}
                            resizeMode={'contain'}
                            style={[Styles.heightWidth102, Styles.alignSelfCenter, data.type == 2 && [Styles.alignSelfFlexEnd]]} />
                    )
                }
            </View>
        </ImageBackground>
    )
}