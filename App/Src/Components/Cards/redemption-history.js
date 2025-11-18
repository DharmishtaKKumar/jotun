/**
 * File : redemption-history.js
 * Description: redemption history card
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version:1.1
*/

import React, { useState, Fragment, useEffect, memo } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';

// manual imports
import { CONSTANTS, COLORS, Styles } from '../../../Theme';
import { I18n } from '../../../Navigator/router';

export default memo(RedemptionHistoryCard);
function RedemptionHistoryCard(props) {

    // useState variables
    const [data, setData] = useState(props.data);

    useEffect(() => {
        setData(props.data);
    }, [props.data]);

    return (
        <View style={[Styles.padding8, Styles.backgroundColorWater, Styles.borderRadius16]}>
            <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween, Styles.marginBottom8]}>
                <View style={[Styles.row, Styles.alignItemsCenter]}>
                    {/* <Image source={require('../../../Assets/images/lit.png')}
                        resizeMode="contain"
                        style={[Styles.heightWidth16]} /> */}
                    <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                        {data.points}{' '}
                    </Text>
                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorDarkJungleGreen]}>
                        {I18n.t('points_redeemed_cap')}
                    </Text>
                </View>

                <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                    {data.date}
                </Text>
            </View>

            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight17, Styles.colorDavyGrey]}>
                {data.description}
            </Text>
        </View>
    )
}