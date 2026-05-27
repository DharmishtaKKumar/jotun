/**
 * File : reward card.js
 * Description: reward redeem card
 * Author URI : https://evoqins.com
 * Integrations: NA
 * Version:1.1
*/

import React, { useState, useEffect, memo } from 'react';
import { TouchableOpacity, Image, View, Text, ImageBackground } from 'react-native';

// manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { I18n } from '../../../Navigator/router';

export default memo(RedeemRewardCard);
function RedeemRewardCard(props) {

    // useState variables
    const [data, setData] = useState(props.data);

    // set initial data
    useEffect(() => {
        console.log('props.data:', props.data);

        setData(props.data);
    }, [props.data]);

    // Function - handling primary button
    const _handleDetail = () => {
        console.log('props.data.id:::1234', props.data.id)
        props.onPress(props.data.id);
    }

    return (
        <View style={[Styles.backgroundColorIsabelline, Styles.borderRadius16, Styles.borderWidth1, Styles.borderColorIsabelline]}
        >

            <ImageBackground
                source={{uri: data?.cover_image}}
                style={[Styles.height93, Styles.width327, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}
                imageStyle={[Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}
            />

            <Image source={{uri: data?.logo}}
                resizeMode="contain"
                style={[Styles.heightWidth48, Styles.borderRadius48, Styles.marginTopMinus24, Styles.marginLeft16]} />

            <View style={[Styles.paddingHorizontal16, Styles.paddingTop10]}>
                <Text style={[Styles.fontSize14, Styles.lineHeight17, Styles.playfairDisplayMedium, Styles.colorRaisinBlack]}
                    numberOfLines={2}>
                    {data.title}
                </Text>
                {
                    props.type == 1 ?
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity} style={[Styles.alignSelfFlexStart, Styles.marginBottom12]}
                                  onPress={() => _handleDetail(data.id)}>
                            <View style={[Styles.marginTop12, Styles.borderRadius16, Styles.paddingHorizontal8, Styles.paddingVertical6, Styles.backgroundColorSpanishYellow]}>
                                <View style={[Styles.rowCenter, Styles.alignSelfCenter]}>

                                    <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.notoSansBold, Styles.colorWhite, Styles.paddkingTop4]}>
                                        {data.points}{' '}
                                    </Text>
                                    <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.notoSansRegular, Styles.colorWhite]}>
                                        {I18n.t('redeemable_points')}
                                    </Text>
                                </View>

                            </View>
                        </TouchableOpacity>
                        :
                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity} style={[Styles.rowCenter, Styles.marginBottom12]}
                            onPress={() => _handleDetail(data.id)}>
                            <View style={[Styles.marginTop12, Styles.borderRadius4, Styles.paddingHorizontal6, Styles.paddingVertical6, Styles.backgroundColorSpanishYellow, Styles.marginRight6]}>
                                <Icon name={'right-arrow'}
                                    size={CONSTANTS.Width12}
                                    color={COLORS.BLACK} />
                            </View>
                            <Text style={[Styles.fontSize12, Styles.lineHeight14, Styles.notoSansMedium, Styles.colorPrimary, Styles.marginTop12]}>
                            {I18n.t('view_details')}
                            </Text>
                        </TouchableOpacity>
                }

            </View>

        </View>
    )
}