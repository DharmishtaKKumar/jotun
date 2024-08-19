/**
 * File : coupon.js
 * Description: coupon card
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version:1.1
*/

import React, { useState, useEffect, memo } from 'react';
import { TouchableOpacity, ImageBackground } from 'react-native';

// manual imports
import { CONSTANTS, Styles } from '../../../Theme';

export default memo(CouponCard);
function CouponCard(props) {

    // useState variables
    const [data, setData] = useState(props.data);

    // set initial data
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
            </ImageBackground >
        </TouchableOpacity >
    )
}