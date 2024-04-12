
/**
 * File : notification.js
 * Description: notification card
 * Author URI : https://evoqins.com
 * Integrations:NA
 * Version:1.1
 */

import React, { Fragment, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image } from 'react-native';

// manual import 
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { EmptyList } from "../../Components/Cards";



export default function NotificationCard(props) {
    // useState variables
    const [data, setData] = useState(props.data);

    // function handle selection 
    function _handleSelect(item) {
        props.onSelect(item);
        //notification card navigation
    }


    return (
        <Fragment >
            {/* notification card flatlist */}
            <FlatList data={data}
                vertical={true}
                showsVerticalScrollIndicator={false}
                keyExtractor={(item, i) => `key-${i}`}
                ListEmptyComponent={() => <EmptyList type={8} />}
                renderItem={({ item, index }) => {
                    return (
                        <Fragment>
                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                style={[Styles.paddingLeft10, Styles.paddingTop10, Styles.paddingRight4, Styles.paddingBottom8, Styles.marginHorizontal16]}
                                onPress={() => _handleSelect(item)}>

                                {/* title and icon */}
                                <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsFlexStart]}>
                                    <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkJungleGreen, Styles.width264]}>
                                        {item.title}
                                    </Text>
                                    <Icon name={'arrow'}
                                        size={CONSTANTS.Width16}
                                        color={COLORS.BALTIC_SEA}
                                        style={[Styles.transForm180]} />
                                </View>

                                {/* description and image */}
                                <View style={[Styles.flexOne, Styles.row, Styles.alignItemsCenter, Styles.spaceBetween]}>
                                    <Text style={[Styles.flexOne, Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkJungleGreen, Styles.textAlignLeft, Styles.marginTop4]}>
                                        {item.description}
                                    </Text>
                                    {
                                        (item.image) &&
                                        <Image source={item.image}
                                            resizeMode={'contain'}
                                            style={[Styles.heightWidth36]} />
                                    }
                                </View>
                            </TouchableOpacity>

                            {/* last item */}
                            {
                                (data.length - 1 != index) &&
                                // card bottom border
                                <View style={[Styles.fullWidth, Styles.height2, Styles.backgroundColorLinkWater, Styles.marginTop4]} />
                            }
                        </Fragment>
                    )
                }} />
        </Fragment>
    )
}
