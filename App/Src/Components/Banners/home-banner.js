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

const MARKETING_BANNERS = [
    {
        id: 1,
        image: require('../../../Assets/images/banner-bg1.png'),
        type: 1,
    },
    {
        id: 2,
        image: require('../../../Assets/images/banner-bg2.png'),
        type: 1,
    },
    {
        id: 3,
        image: require('../../../Assets/images/banner-bg1.png'),
        type: 2,
    },
];

export default function HomeBanner() {

    // reference variables
    const scrollRef = useRef();

    // useState variables
    const [bannerIndex, setBannerIndex] = useState(0);

    useEffect(() => {
        const autoPlaySlider = setTimeout(() => {
            // console.log('scrolled');
            var index;
            if (bannerIndex == 2) {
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
    const _handleBannerPress = (id) => {
        //
    }

    return (
        <View>
            <FlatList data={MARKETING_BANNERS}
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
                                onPress={_handleBannerPress} />
                        </View>
                    )
                }} />

            {/* banners dot indicators */}
            <View style={[Styles.row, Styles.center]}>
                {
                    MARKETING_BANNERS.map((item, index) => <View key={index} style={[Styles.heightWidth4, Styles.borderRadius8, Styles.backgroundColorHawkesBlue, Styles.marginRight3, index == bannerIndex && [Styles.width12, Styles.backgroundColorDeepSaphire]]} />)
                }
            </View>
        </View>
    )
}