
/**
 * File : notification.js
 * Description: notification card
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */

import React, { Fragment, useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';

// manual import 
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { EmptyList } from "../../Components/Cards";



export default function NotificationCard(props) {
    // useState variables
    const [data, setData] = useState(props.data);

    useEffect(() => {
        console.log('notification data ::=>', props.data);
    }, [props.data]);

    // function handle selection 
    function _handleSelect(data) {
        console.log('news data :::=>', data);
        props.onSelect(data);
        //notification card navigation
    }


    return (
        <Fragment>
            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                style={[Styles.paddingLeft10, Styles.paddingTop10, Styles.paddingRight4, Styles.paddingBottom8, Styles.marginHorizontal16]}
                onPress={() => _handleSelect(data)}>

                {/* title and icon */}
                <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsFlexStart]}>
                    <Text style={[Styles.playfairDisplayRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen, Styles.width264]}>
                        {data.title}
                    </Text>
                    <Icon name={'arrow'}
                        size={CONSTANTS.Width16}
                        color={COLORS.BALTIC_SEA}
                        style={[Styles.transForm180]} />
                </View>

                {/* description and image */}
                <View style={[Styles.flexOne, Styles.row, Styles.alignItemsCenter, Styles.spaceBetween]}>
                    <Text style={[Styles.flexOne, Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen, Styles.textAlignLeft, Styles.marginTop4]}>
                        {data.description}
                    </Text>
                    {
                        (data.image) &&
                        <Image source={{ uri: data.image }}
                            resizeMode={'cover'}
                            style={[Styles.heightWidth36]} />
                    }
                </View>
            </TouchableOpacity>

            {/* last data */}
            {
                (!props.lastItem) &&
                // card bottom border
                <View style={[Styles.fullWidth, Styles.height1, Styles.backgroundColorLinkWater, Styles.marginTop4]} />
            }
        </Fragment>

    )
}
