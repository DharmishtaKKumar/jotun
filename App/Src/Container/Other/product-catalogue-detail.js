
/**
 * File : product-catalogue-detail.js
 * Description: product catalogue details screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-safe-area-context
 * Version:1.1
 */

import React, { useEffect, useState } from "react";
import { View, ScrollView, Image, Text } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import SwiperFlatList from '../../Plugins/SwiperFlatlist';
import { useNavigation } from "@react-navigation/native";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { ActivityIndicators, CustomNavigation } from "../../Components/Other";
import { I18n } from "../../../Navigator/router";
import { TouchableOpacity } from "react-native";
import { PrimaryButton } from "../../Components/Button";

const TABS = [
    {
        id: 1,
        name: 'Overview'
    },
    {
        id: 2,
        name: 'Product Information'
    },
    {
        id: 3,
        name: 'Features'
    },
    {
        id: 4,
        name: 'Datasheets'
    },
];

const OVERVIEW = ['Smooth Matt finish', 'Advanced easy clean technology', 'No Smell', 'Improved indoor air quality'];

export default function ProductCatalogueDetails(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation declaration
    const navigation = useNavigation();

    // useState variable
    const [screenLoading, setScreenLoading] = useState(true);
    const [selectedTab, setSelectedTab] = useState(1);

    // initial set data
    useEffect(() => {
        setTimeout(() => {
            setScreenLoading(false);
        }, 500);
    }, []);

    // handling tab selection
    const _handleSelect = (id) => {
        setSelectedTab(id);
    }

    // handling find dealer
    const _findDealer = () => {
        navigation.navigate('find-dealer')
    }

    // handling sheet download
    const _handleDownloadSheet = (sheet) => {
        //
    }

    //Function to handle the paint calculator 
    const _handlePaintCalculator = () => {
        //dummy url
        navigation.navigate('webviews', {
            url: 'https://www.figma.com/design/Sn3x6rojkpEHT3EuphDt9m/Jotun_-new?node-id=804-1306&t=ILfBn1EAUBG1EWGd-0',
            // resourceType: data.resource_type
        });
    }

    // Inline component - feature card
    const FeatureCard = ({ icon, label, value }) => {
        return (
            <View style={[Styles.paddingVertical8, Styles.row, Styles.alignItemsFlexStart, Styles.marginBottom16]}>
                <Icon name={icon}
                    size={CONSTANTS.Width24}
                    color={COLORS.BLACK} />

                <View style={[Styles.marginLeft8]}>
                    <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.colorRaisinBlack, Styles.marginBottom6]}>
                        {label}
                    </Text>
                    <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkLiver]}>
                        {value}
                    </Text>
                </View>
            </View>
        )
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            <CustomNavigation title={'Product detail'} back_navigation={true} />

            <View style={[Styles.height36, Styles.backgroundColorNavyBlue]} />

            <View style={[Styles.flexOne, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.paddingTop8, Styles.marginTopMinus32, { backgroundColor: '#F7F7F7' }]}>
                {
                    (screenLoading) ? <ActivityIndicators /> : (
                        <View style={[Styles.flexOne, Styles.padding16]}>
                            <ScrollView showsVerticalScrollIndicator={false}
                                bounces={false}
                                keyboardShouldPersistTaps={'always'}
                                style={[Styles.fullHeight]}
                                contentContainerStyle={[Styles.flexGrowOne]}
                                overScrollMode={'never'}>

                                <View style={[Styles.width328, Styles.height151, Styles.center, Styles.borderRadius16, Styles.marginBottom16, { backgroundColor: '#EDEDED' }]}>
                                    <SwiperFlatList index={2}
                                        showPagination={true}
                                        autoplay={true}
                                        autoplayDelay={2}
                                        autoplayLoop={true}
                                        autoplayLoopKeepAnimation={true}
                                        contentContainerStyle={[Styles.width120]}
                                        paginationStyle={[Styles.paddingTop32]}
                                        paginationStyleItem={[Styles.heightWidth4, Styles.backgroundColorLogoYellow]}
                                        paginationStyleItemActive={[Styles.width12, Styles.backgroundColorDeepSaphire]}
                                        data={[1, 2, 3]}
                                        renderItem={({ item }) => (
                                            <Image source={require('../../../Assets/images/point-box1.png')}
                                                resizeMode={'contain'}
                                                style={[Styles.height120, Styles.width120]} />
                                        )} />
                                </View>

                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorDarkGrey, Styles.marginBottom4]}>
                                    Topcoat
                                </Text>

                                <Text style={[Styles.playfairDisplayMedium, Styles.fontSize14, Styles.lineHeight24, Styles.colorRaisinBlack, Styles.marginBottom16]}>
                                    Fenomastic Wonderwall Lux
                                </Text>

                                <View style={[Styles.rowCenter, Styles.marginBottom16]}>
                                    <ScrollView showsHorizontalScrollIndicator={false}
                                        bounces={false}
                                        horizontal={true}
                                        keyboardShouldPersistTaps={'always'}
                                        overScrollMode={'never'}>
                                        {
                                            TABS.map((item, index) => {

                                                let is_selected = item.id == selectedTab;
                                                return (
                                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                        style={[Styles.padding8, Styles.borderRadius4, Styles.marginRight8, is_selected && [Styles.backgroundColorLogoYellow]]}
                                                        disabled={is_selected}
                                                        onPress={() => _handleSelect(item.id)}>
                                                        <Text style={[Styles.notoSansSemiBold, Styles.fontSize10, Styles.lineHeight14, Styles.colorRaisinBlack]}>
                                                            {item.name}
                                                        </Text>
                                                    </TouchableOpacity>
                                                )
                                            })
                                        }
                                    </ScrollView>
                                </View>

                                <View style={[Styles.marginBottom16]}>
                                    {
                                        // ---------------------------------- OVERVIEW SECTION ----------------------------------
                                        (selectedTab == 1) && (
                                            <View style={[Styles.flexOne]}>
                                                {
                                                    OVERVIEW.map((item, index) => {
                                                        return (
                                                            <View style={[Styles.rowCenter, Styles.marginBottom4]}>
                                                                <View style={[Styles.heightWidth4, Styles.borderRadius10, Styles.marginRight12, { backgroundColor: COLORS.DARK_LIVER }]} />

                                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkLiver]}>
                                                                    {item}
                                                                </Text>
                                                            </View>
                                                        )
                                                    })
                                                }
                                            </View>
                                        )
                                    }

                                    {
                                        // ---------------------------------- PRODUCT INFO SECTION ----------------------------------
                                        (selectedTab == 2) && (
                                            <View style={[Styles.flexOne]}>
                                                <Text style={[Styles.playfairDisplayRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorRaisinBlack, Styles.marginBottom8]}>
                                                    Discover Fenomastic Wonderwall Lux
                                                </Text>
                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorRaisinBlack, Styles.marginBottom16]}>
                                                    This is a unique matt paint with a luxuriously smooth finish. With the new advanced easy-clean technology, it's the only matt paint that is as washable as silk paint. It has absolutely no smell or any harmful chemicals, actively purifies the air, and improves your indoor air quality.
                                                </Text>
                                                <Text style={[Styles.playfairDisplayRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorRaisinBlack, Styles.marginBottom8]}>
                                                    Discover our latest brochure
                                                </Text>
                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorRaisinBlack, Styles.marginBottom16]}>
                                                    Give your home a makeover with our extensive range of premium products and beautiful colours.
                                                </Text>

                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    style={[Styles.rowCenter, Styles.marginBottom24]}>
                                                    <View style={[Styles.heightWidth20, Styles.backgroundColorLogoYellow, Styles.center, Styles.borderRadius4, Styles.marginRight6]}>
                                                        <Icon name={'download'}
                                                            size={CONSTANTS.Width16}
                                                            color={COLORS.RAISIN_BLACK} />
                                                    </View>

                                                    <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.colorPrimary]}>
                                                        Download Brochure
                                                    </Text>
                                                </TouchableOpacity>

                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    style={[Styles.rowCenter, Styles.marginBottom24]}>
                                                    <Icon name={'download'}
                                                        size={CONSTANTS.Width20}
                                                        color={COLORS.RAISIN_BLACK}
                                                        style={[Styles.marginRight8]} />

                                                    <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorRaisinBlack, Styles.underLine]}>
                                                        How to apply
                                                    </Text>
                                                </TouchableOpacity>
                                            </View>
                                        )
                                    }

                                    {
                                        // ---------------------------------- FEATURES SECTION ----------------------------------
                                        (selectedTab == 3) && (
                                            <View style={[Styles.flexOne]}>

                                                <FeatureCard icon={'function-area'}
                                                    label={'Funtional area'}
                                                    value={'Wall'} />

                                                <FeatureCard icon={'coverage'}
                                                    label={'Coverage'}
                                                    value={'10 sq/m'} />

                                                <FeatureCard icon={'surface'}
                                                    label={'Surface'}
                                                    value={'Concrete, Concrete/Masonry, Even Surface'} />

                                                <FeatureCard icon={'finish'}
                                                    label={'Finish'}
                                                    value={'Matt finish'} />

                                                <FeatureCard icon={'dry-time'}
                                                    label={'Dry Time'}
                                                    value={'6 hrs'} />

                                                <FeatureCard icon={'coats'}
                                                    label={'Coats'}
                                                    value={'2 Coats'} />
                                            </View>
                                        )
                                    }

                                    {
                                        // ---------------------------------- DATASHEETS SECTION ----------------------------------
                                        (selectedTab == 4) && (
                                            <View style={[Styles.flexOne]}>
                                                {
                                                    ['Technical Data Sheet', 'Usage guide'].map((item, index) => {
                                                        return (
                                                            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom16]}>
                                                                <View style={[Styles.rowCenter, Styles.fullWidth70]}>
                                                                    <Icon name={'document'}
                                                                        size={CONSTANTS.Width24}
                                                                        color={COLORS.BLACK}
                                                                        style={[Styles.marginRight8]} />

                                                                    <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.colorRaisinBlack]}>
                                                                        {item}
                                                                    </Text>

                                                                    <View style={[Styles.heightWidth4, Styles.borderRadius10, Styles.marginHorizontal4, { backgroundColor: COLORS.DARK_LIVER }]} />

                                                                    <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.colorDarkLiver]}>
                                                                        English
                                                                    </Text>
                                                                </View>

                                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                    onPress={() => _handleDownloadSheet(item)}>
                                                                    <Icon name={'download'}
                                                                        size={CONSTANTS.Width16}
                                                                        color={COLORS.RAISIN_BLACK} />
                                                                </TouchableOpacity>
                                                            </View>
                                                        )
                                                    })
                                                }
                                            </View>
                                        )
                                    }
                                </View>
                                <View>
                                    <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkLiver]}>
                                        Not Sure how much paint you need?
                                    </Text>

                                    <View style={[Styles.rowCenter, Styles.textAlignCenter, Styles.marginTop12]}>
                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            style={[Styles.marginRight6, Styles.heightWidth20, Styles.borderRadius4, Styles.backgroundColorLogoYellow, Styles.center]}
                                            onPress={() => _handlePaintCalculator()}>

                                            <Icon name={'paint-calculator'}
                                                size={CONSTANTS.Width12}
                                                color={COLORS.RAISIN_BLACK} />
                                        </TouchableOpacity>

                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorPrimary]}>
                                            Open Paint Calculator
                                        </Text>
                                    </View>
                                </View>
                            </ScrollView>


                            <PrimaryButton label={'Find Dealer'}
                                buttonStyle={[Styles.borderRadius4, Styles.backgroundColorLogoYellow]}
                                buttonTextStyle={[Styles.colorPrimary]}
                                loading={false}
                                onPress={_findDealer} />
                        </View>
                    )
                }
            </View>
        </SafeAreaView>
    )
}