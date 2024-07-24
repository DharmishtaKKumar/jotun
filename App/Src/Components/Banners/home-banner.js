/*
 *   File : marketing.js
 *   Author URI : https://evoqins.com
 *   Description : marketing banner component
 *   Integrations : NA
 *   Version : v1.1
 */

import React, { useEffect, useState, memo, useRef } from "react";
import { View, FlatList } from 'react-native'

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import MarketingBanner from './marketing';

export default function HomeBanner(props) {

    // reference variables
    const scrollRef = useRef();

    // useState variables
    const [data, setData] = useState([]);
    const [bannerIndex, setBannerIndex] = useState(0);

    // initial get data
    useEffect(() => {
        setData(props.data);
    }, [props.data]);


    useEffect(() => {
        const autoPlaySlider = setTimeout(() => {
            var index;
            if (bannerIndex == data.length - 1) {
                index = 0;
            } else {
                index = bannerIndex + 1;
            }
            scrollRef.current.scrollToIndex({
                index: index,
                animated: true
            })
        }, 5000);
        return () => clearTimeout(autoPlaySlider);
    }, [bannerIndex]);

    // Function - handling banner press
    const _handleBannerPress = (data) => {
        props.onSelect(data);
    }

    return (
        <View>
            <FlatList data={data}
                ref={scrollRef}
                bounces={false}
                horizontal={true}
                overScrollMode={'never'}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={[Styles.paddingVertical16, Styles.paddingBottom8]}
                pagingEnabled={true}
                keyExtractor={(item, index) => `key-${index}`}
                key={'-'}
                onViewableItemsChanged={({ changed, viewableItems }) => {
                    let viewable_index = viewableItems[viewableItems.length - 1].index;
                    setBannerIndex(viewable_index);
                }}
                renderItem={({ item, index }) => {
                    return (
                        <View style={[Styles.width, Styles.paddingHorizontal16]}>
                            <MarketingBanner data={item}
                                onPress={(data) => { _handleBannerPress(data) }} />
                        </View>
                    )
                }} />

            {/* banners dot indicators */}
            <View style={[Styles.row, Styles.center]}>
                {
                    data.map((item, index) => <View key={index} style={[Styles.heightWidth4, Styles.borderRadius8, Styles.backgroundColorHawkesBlue, Styles.marginRight3, index == bannerIndex && [Styles.width12, Styles.backgroundColorDeepSaphire]]} />)
                }
            </View>
        </View>
    )
}