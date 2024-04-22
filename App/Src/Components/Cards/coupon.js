/**
 * File : coupon.js
 * Description: coupon card
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version:1.1
*/

import React, { useState, Fragment, useEffect, memo } from 'react';
import { View, Text, TouchableOpacity, ImageBackground, Image } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import { PrimaryButton } from '../Button';

export default memo(CouponCard);
function CouponCard(props) {

    // useState variables
    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    // Function - handling primary button
    const _handleRedeemNow = () => {
        props.onPress();
    }

    return (
        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
            style={[Styles.height175, Styles.width328]}
            onPress={() => _handleRedeemNow()}>
            <ImageBackground source={{ uri: data.offer_image }}
                style={[Styles.fullWidth, Styles.fullHeight]}
                imageStyle={[Styles.borderRadius8]} >
                {/* <View style={[Styles.paddingVertical16, Styles.paddingHorizontal24]}>
                    <View style={[Styles.rowCenter, Styles.marginBottom5]}>
                        <Image source={require('../../../Assets/images/lit.png')}
                            resizeMode="contain"
                            style={[Styles.heightWidth24]} />
                        <Text style={[Styles.notoSansSemiBold, Styles.fontSize24, Styles.colorWhite]}>
                            {data.offer_points}
                        </Text>
                    </View>

                    <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.lineHeight22, Styles.colorWhite]}>
                        {data.offer_name}
                    </Text>

                    <View style={[Styles.marginTop10, Styles.marginBottom14, Styles.rowCenter]}>
                        <View style={[Styles.heightWidth2, Styles.borderRadius4, Styles.marginRight6, Styles.backgroundColorWhite]} />
                        <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight20, Styles.colorWhite]}>
                            {data.valid_date_from}{' '}{data.valid_time_from} - {data.valid_date_to}{' '}{data.valid_time_to}
                        </Text>
                    </View>

                    <PrimaryButton type={1}
                        loading={false}
                        label={'Redeem now'}
                        buttonStyle={Styles.height40}
                        onPress={() => _handleRedeemNow()} />
                </View> */}

                {/* TODO: remove this statically positioned image once we get the proper image from the api */}
                {/* <Image source={require('../../../Assets/images/gift-opened.png')}
                resizeMode="contain"
                style={[Styles.heightWidth85, Styles.position, Styles.top16, Styles.right16]} /> */}
            </ImageBackground >
        </TouchableOpacity >
    )
}