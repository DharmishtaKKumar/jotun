
/**
 * File : product-catalogue-detail.js
 * Description: product catalogue details screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-safe-area-context
 * Version:1.1
 */

import React, { useEffect, useState } from "react";
import { View, ScrollView, Image, Text, Linking, Platform, ActivityIndicator } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import SwiperFlatList from '../../Plugins/SwiperFlatlist';
import { useNavigation } from "@react-navigation/native";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { ActivityIndicators, CustomNavigation } from "../../Components/Other";
import { I18n } from "../../../Navigator/router";
import { TouchableOpacity } from "react-native";
import { PrimaryButton, SecondaryButton } from "../../Components/Button";
import { Service } from "../../../Service";
import RNFetchBlob from 'react-native-blob-util';

const OVERVIEW = ['Smooth Matt finish', 'Advanced easy clean technology', 'No Smell', 'Improved indoor air quality'];

export default function ProductCatalogueDetails(props) {

    const TABS = [
        {
            id: 1,
            name: I18n.t('overview')
        },
        {
            id: 2,
            name: I18n.t('product_information')
        },
        {
            id: 3,
            name: I18n.t('features')
        },
        {
            id: 4,
            name: I18n.t('datasheets')
        },
    ];

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation declaration
    const navigation = useNavigation();

    // useState variable
    const [screenLoading, setScreenLoading] = useState(true);
    const [selectedTab, setSelectedTab] = useState(1);
    const [productId, setProductId] = useState(props.route.params.id);
    const [productDetail, setProductDetail] = useState([]);
    const [downloading, setDownloading] = useState(false);


    useEffect(() => {
        setProductId(props.route.params.id);
    }, [props.route.params.id]);

    // initial set data
    useEffect(() => {
        setScreenLoading(true);
        _catalougeDetail();
    }, []);

    // handling tab selection
    const _handleSelect = (id) => {
        setSelectedTab(id);
    }

    // handling find dealer
    const _findDealer = () => {
        navigation.navigate('find-dealer')
    }

    const _findColor = () => {
        navigation.navigate('find-color')
    }

    // handling how to apply
    const _handleHowToApply = async () => {
        await Linking.openURL(productDetail.redirection_url);
    }

    //Function to handle the paint calculator
    const _handlePaintCalculator = () => {
        navigation.navigate('webviews', {
            url: 'https://www.jotun.com/me-en/jotun/decorative/interior/products/fenomastic-wonderwall-life',
            resourceType: 'PAINT_CALCULATOR'
        });
    }

    //Function to download the docs
    const _downloadDocs = async (download_url) => {
        if (!download_url) return;

        try {
            // Android permission check
            if (Platform.OS === 'android') {
                const osVersion = Number(Platform.constants?.Release);
                if (osVersion < 13) {
                    const hasPermission = await _checkPermission();
                    if (!hasPermission) return;
                }
            }

            setDownloading(true);

            const { config, fs } = RNFetchBlob;
            const fileName = download_url
                .substring(download_url.lastIndexOf('/') + 1)
                .split('?')[0];

            const downloadPath =
                Platform.OS === 'android'
                    ? fs.dirs.DownloadDir + '/' + fileName
                    : fs.dirs.DocumentDir + '/' + fileName;

            const options = {
                fileCache: true,
                path: downloadPath,
                addAndroidDownloads: {
                    useDownloadManager: true,
                    notification: true,
                    path: downloadPath,
                    description: 'Downloading brochure',
                },
            };

            const res = await config(options).fetch('GET', download_url);

            // iOS: open file after download
            if (Platform.OS === 'ios') {
                RNFetchBlob.ios.openDocument(res.path());
            }
        } catch (error) {
            console.log('Download error:', error);
        } finally {
            setDownloading(false);
        }
    };

    // Inline component - feature card
    // const FeatureCard = ({ icon, label, value }) => {
    //     return (
    //         <View style={[Styles.paddingVertical8, Styles.row, Styles.alignItemsFlexStart, Styles.marginBottom16]}>
    //             <Icon name={icon}
    //                 size={CONSTANTS.Width24}
    //                 color={COLORS.BLACK} />

    //             <View style={[Styles.marginLeft8]}>
    //                 <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.colorRaisinBlack, Styles.marginBottom6]}>
    //                     {label}
    //                 </Text>
    //                 <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkLiver]}>
    //                     {value}
    //                 </Text>
    //             </View>
    //         </View>
    //     )
    // }


    // API to call catalouge list
    async function _catalougeDetail() {
        let get = false;
        let api = "catalogue/detail";
        let params = {
            catalogue_id: productId
        };

        try {
            let response = await Service(get, api, params, null, false);
            console.log(api, 'response', JSON.stringify(response), params);

            if (response.status_code == 200) {
                console.log('success');
                setProductDetail(response.data);

            } else if (response.status_code == 401) {
                signOut();
            } else {
                console.log('api response error');
            }
            setScreenLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }

    return (
        // <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
        //     forceInset={CONSTANTS.forceInset}>
<SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorNavyBlue]}
            edges={['top']}
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            <CustomNavigation title={I18n.t('product_detail')} back_navigation={true} />

            <View style={[Styles.height36, Styles.backgroundColorNavyBlue]} />

            <View style={[Styles.flexGrowOne, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.paddingTop8, Styles.marginTopMinus32, Styles.backgroundColorWhite]}>
                {
                    (screenLoading) ? <ActivityIndicators /> : (
                        <View style={[Styles.flexOne, Styles.marginTop16,Styles.paddingHorizontal16, Styles.backgroundColorWhite]}>
                            <ScrollView showsVerticalScrollIndicator={false}
                                bounces={false}
                                keyboardShouldPersistTaps={'always'}
                         style={[Styles.fullHeight, Styles.backgroundColorWhite]}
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
                                        data={productDetail?.product_images}
                                        renderItem={({ item }) => (
                                            <Image source={{ uri: item }}
                                                resizeMode={'contain'}
                                                style={[Styles.height120, Styles.width120]} />
                                        )} />
                                </View>

                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight14, Styles.colorDarkGrey, Styles.marginBottom4]}>
                                    {productDetail?.product_type ?? ''}
                                </Text>

                                <Text style={[Styles.playfairDisplayMedium, Styles.fontSize14, Styles.lineHeight24, Styles.colorRaisinBlack, Styles.marginBottom16]}>
                                    {productDetail?.name ?? ''}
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
                                                {/* {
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
                                                } */}

                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorDarkLiver]}>
                                                    {productDetail.product_overview}
                                                </Text>
                                            </View>
                                        )
                                    }

                                    {
                                        // ---------------------------------- PRODUCT INFO SECTION ----------------------------------
                                        (selectedTab == 2) && (
                                            <View style={[Styles.flexOne]}>
                                                <Text style={[Styles.playfairDisplayRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorRaisinBlack, Styles.marginBottom8]}>
                                                    {productDetail.product_title ?? ''}
                                                </Text>
                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorRaisinBlack, Styles.marginBottom16]}>
                                                    {productDetail.description}
                                                    {/* This is a unique matt paint with a luxuriously smooth finish. With the new advanced easy-clean technology, it's the only matt paint that is as washable as silk paint. It has absolutely no smell or any harmful chemicals, actively purifies the air, and improves your indoor air quality. */}
                                                </Text>
                                                <Text style={[Styles.playfairDisplayRegular, Styles.fontSize14, Styles.lineHeight24, Styles.colorRaisinBlack, Styles.marginBottom8]}>
                                                    {productDetail.brochure ?? ''}
                                                </Text>
                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorRaisinBlack, Styles.marginBottom16]}>
                                                    {productDetail.brochure_description}
                                                </Text>

                                                {/* <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    style={[Styles.rowCenter, Styles.marginBottom24]}
                                                       onPress={() => _downloadDocs(productDetail?.brochure_url)}>
                                                    <View style={[Styles.heightWidth20, Styles.backgroundColorLogoYellow, Styles.center, Styles.borderRadius4, Styles.marginRight6]}>
                                                        <Icon name={'download'}
                                                            size={CONSTANTS.Width16}
                                                            color={COLORS.RAISIN_BLACK} />
                                                    </View>

                                                    <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.colorPrimary]}>
                                                        Download Brochure
                                                    </Text>
                                                </TouchableOpacity> */}
                                                <TouchableOpacity
                                                    activeOpacity={CONSTANTS.activeOpacity}
                                                    disabled={downloading}
                                                    style={[Styles.rowCenter, Styles.marginBottom24]}
                                                    onPress={() => _downloadDocs(productDetail?.brochure_url)}>
                                                    <View style={[Styles.heightWidth20, Styles.backgroundColorLogoYellow, Styles.center, Styles.borderRadius4, Styles.marginRight6]}>
                                                        <Icon name={'download'}
                                                            size={CONSTANTS.Width16}
                                                            color={COLORS.RAISIN_BLACK} />
                                                    </View>
                                                    {downloading ? (
                                                        <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                                                    ) : (
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.colorPrimary]}>
                                                            {I18n.t('download_brochure')}</Text>
                                                    )}
                                                </TouchableOpacity>

                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                    style={[Styles.rowCenter, Styles.marginBottom24]}
                                                    onPress={() => _handleHowToApply()}>
                                                    <Icon name={'download'}
                                                        size={CONSTANTS.Width20}
                                                        color={COLORS.RAISIN_BLACK}
                                                        style={[Styles.marginRight8]} />

                                                    <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorRaisinBlack, Styles.underLine]}>
                                                        {productDetail.redirection_title ?? ''}
                                                    </Text>
                                                </TouchableOpacity>
                                            </View>
                                        )
                                    }

                                    {
                                        // ---------------------------------- FEATURES SECTION ----------------------------------
                                        (selectedTab == 3) && (
                                            <View style={[Styles.flexOne]}>

                                                {productDetail.features.map((item) => {
                                                    console.log('item::', item);

                                                    return (
                                                        <View style={[Styles.paddingVertical8, Styles.row, Styles.alignItemsFlexStart, Styles.marginBottom16]}>
                                                            {/* <Icon name={icon}
                    size={CONSTANTS.Width24}
                    color={COLORS.BLACK} /> */}
                                                            <Image source={{ uri: item.cover_image_url }}
                                                                resizeMode={'contain'}
                                                                style={[Styles.heightWidth24]} />

                                                            <View style={[Styles.marginLeft8]}>
                                                                <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.colorRaisinBlack, Styles.marginBottom6]}>
                                                                    {item.title}
                                                                </Text>
                                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkLiver]}>
                                                                    {item.description}
                                                                </Text>
                                                            </View>
                                                        </View>
                                                    )
                                                })}

                                                {/* <FeatureCard icon={'functional-area'}
                                                    label={'Funtional area'}
                                                    value={'Wall'} /> */}
                                            </View>
                                        )
                                    }

                                    {
                                        // ---------------------------------- DATASHEETS SECTION ----------------------------------
                                        (selectedTab == 4) && (
                                            <View style={[Styles.flexOne]}>
                                                {
                                                    [I18n.t('download_data_sheet')].map((item, index) => {
                                                        return (
                                                            <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom16]}>
                                                                <View style={[Styles.rowCenter, Styles.fullWidth70]}>
                                                                    {/* <Icon name={'document'}
                                                                        size={CONSTANTS.Width24}
                                                                        color={COLORS.BLACK}
                                                                        style={[Styles.marginRight8]} /> */}

                                                                    <Image source={require('../../../Assets/images/download-note.png')}
                                                                        resizeMode={'contain'}
                                                                        style={[Styles.marginRight8, Styles.heightWidth24]} />

                                                                    <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.colorRaisinBlack]}>
                                                                        {item}
                                                                    </Text>

                                                                    {/* <View style={[Styles.heightWidth4, Styles.borderRadius10, Styles.marginHorizontal4, { backgroundColor: COLORS.DARK_LIVER }]} />

                                                                    <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.colorDarkLiver]}>
                                                                        English
                                                                    </Text> */}
                                                                </View>

                                                                <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                    onPress={() => _downloadDocs(productDetail?.datasheet_url)}>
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
                                <View style={[Styles.paddingBottom24]}>
                                    <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorDarkLiver]}>
                                        {I18n.t('not_sure_how_much_paint')}
                                    </Text>

                                    <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity} style={[Styles.rowCenter, Styles.textAlignCenter, Styles.marginTop12]}
                                        onPress={() => _handlePaintCalculator()}>
                                        <View
                                            style={[Styles.marginRight6, Styles.heightWidth20, Styles.borderRadius4, Styles.backgroundColorLogoYellow, Styles.center]}
                                        >
                                            <Icon name={'paint-calculator'}
                                                size={CONSTANTS.Width12}
                                                color={COLORS.RAISIN_BLACK} />
                                        </View>

                                        <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorPrimary]}>
                                            {I18n.t('open_paint_calculator')}
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            </ScrollView>

                            {/* <View style={[Styles.row]}>
                                <View style={[Styles.marginRight8, Styles.flexOne]}>
                                    <SecondaryButton label={'Find Color'}
                                        buttonStyle={[Styles.borderRadius4, Styles.backgroundColorWhite]}
                                        buttonTextStyle={[Styles.colorPrimary]}
                                        loading={false}
                                        onPress={_findColor} />
                                </View>
                                <View style={[Styles.flexOne]}>
                                    <SecondaryButton label={'Find Dealer'}
                                        buttonStyle={[Styles.borderRadius4, Styles.backgroundColorLogoYellow]}
                                        buttonTextStyle={[Styles.colorPrimary]}
                                        loading={false}
                                        onPress={_findDealer} />
                                </View>
                            </View> */}
                        </View>
                    )
                }
            </View>
        </SafeAreaView>
    )
}