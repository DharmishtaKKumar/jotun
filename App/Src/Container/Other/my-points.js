/**
 * File : my-points.js
 * Description: my points screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context
 * Version:1.1
 */

import React, { useEffect, useState, useContext } from "react";
import { Text, View, ScrollView, FlatList, ImageBackground, Image, I18nManager } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Service } from "../../../Service";

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { CustomNavigation, ActivityIndicators } from "../../Components/Other";
import { PrimaryButton } from "../../Components/Button";
import { AuthContext, I18n } from "../../../Navigator/router";
import { TouchableOpacity } from "react-native";

// point earn data
const POINT_EARN = [
    {
        id: 1,
        name: 'quiz',
        percentage: 0,
        color: '#718AD1'
    },
    {
        id: 2,
        name: 'course',
        percentage: 0,
        color: '#4A6AC5'
    },
    {
        id: 3,
        name: 'video',
        percentage: 0,
        color: '#324D99'
    },
    {
        id: 4,
        name: 'sale',
        percentage: 0,
        color: '#718BF2'
    },
    {
        id: 5,
        name: 'birthday',
        percentage: 0,
        color: '#4A6BD6'
    },
    {
        id: 6,
        name: 'other',
        percentage: 0,
        color: '#324D78'
    },
];

// tabs data
const TABS = [
    {
        id: 1,
        label: 'Training reward'
    },
    {
        id: 2,
        label: 'Scanned invoices'
    }
];

export default function MyPoints() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // navigation declaration
    const navigation = useNavigation();

    // useSate variable
    const [screenLoading, setScreenLoading] = useState(true);
    const [earnPointData, setEarnPointData] = useState([]);
    const [firstItem, setFirstItem] = useState(null);
    const [lastItem, setLastItem] = useState(null);
    const [customKPIData, setCustomKPIData] = useState({});
    const [activeTab, setActiveTab] = useState(1);
    const [scannedInvoicesData, setScannedInvoicesData] = useState({});
    const [scannedInvoicesList, setScannedInvoicesList] = useState([]);

    useEffect(() => {
        if (activeTab == 1) {
            _getMyPoints();
        } else {
            _getScannedInvoicesData();
        }
    }, [activeTab]);

    // Function - handle redeem
    function _handleRedeem() {
        navigation.navigate('coupons-redemptions');
    }

    // Function - invoice details
    function _invoiceDetails(id) {
        navigation.navigate('scanned-invoice-details', { id: id });
    }

    // API - handling favourite
    async function _getMyPoints() {
        let get = true;
        let api = "profile/reward-tracking";
        let params = null;
        try {
            setScreenLoading(true);
            let response = await Service(get, api, params);
            // console.log(api, 'response |', JSON.stringify(response));

            if (response.status_code == 200) {
                setEarnPointData(response.data.data);
                const breakdown_point = response.data.data.points_breakdown;

                Object.values(breakdown_point).forEach((value, index) => {
                    POINT_EARN[index].percentage = value;
                });

                let firstIndex = null;
                let lastIndex = null;
                for (let i = 0; i < POINT_EARN.length; i++) {
                    if (POINT_EARN[i].percentage > 0) {
                        if (firstIndex === null) {
                            firstIndex = i;
                            setFirstItem(i);
                        }
                        lastIndex = i;
                        setLastItem(i);
                    }
                }
                await _getCustomKPI();
                setScreenLoading(false);
            } else if (response.status_code == 401) {
                signOut();
            }
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    // API - get all data in screen
    const _getCustomKPI = async () => {
        let api = 'custom-kpi/get';
        let is_get = true;
        let params = null;

        try {
            let response = await Service(is_get, api, params);
            console.log(api, 'response |', JSON.stringify(response));

            if (response.status_code == 200) {
                setCustomKPIData(response.data);
            }
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    // API - sacnned invoices data
    const _getScannedInvoicesData = async () => {
        let is_get = true;
        let api = 'profile/ocr-reward-tracking';
        let params = null;

        try {
            setScreenLoading(true);
            let response = await Service(is_get, api, params);
            console.log(api, 'response |', JSON.stringify(response));

            if (response.status_code == 200) {
                setScannedInvoicesData(response.data);
                setScannedInvoicesList(response.data?.data);
            }
            setScreenLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            <CustomNavigation title={I18n.t('my_points')} back_navigation={true} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.height32, Styles.backgroundColorNavyBlue]} />


                {/* my points  data  */}
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.padding16, { marginTop: -32 }]}>
                    <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                        Rewards
                    </Text>

                    <View style={[Styles.rowCenter, Styles.marginTop16, Styles.marginBottom24]}>
                        {
                            TABS.map((item, index) => {

                                let is_selected = item.id == activeTab;
                                return (
                                    <TouchableOpacity key={index}
                                        activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={() => setActiveTab(item.id)}
                                        style={[Styles.padding8, Styles.borderRadius4, is_selected && [{ backgroundColor: '#E7DFCD' }]]}>
                                        <Text style={[Styles.notoSansSemiBold, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                                            {item.label}
                                        </Text>
                                    </TouchableOpacity>
                                )
                            })
                        }
                    </View>
                    {
                        (screenLoading) ?
                            // page loader
                            <ActivityIndicators />
                            :
                            <View>
                                <ImageBackground source={require('../../../Assets/images/profile-bg.png')}
                                    // resizeMode="contain"
                                    style={[Styles.width328, Styles.paddingVertical16]}
                                    imageStyle={[Styles.borderRadius16]}>

                                    <View style={[Styles.center, Styles.marginTop30]}>
                                        <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                            {I18n.t('total_earned_points')}
                                        </Text>
                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop4]}>
                                            <Image source={require('../../../Assets/images/lit.png')}
                                                resizeMode="contain"
                                                style={[Styles.heightWidth24]} />
                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize24, Styles.colorCarminePink]}>
                                                {activeTab == 1 ? earnPointData.total_points : scannedInvoicesData?.total_points}
                                            </Text>
                                        </View>

                                        {
                                            (activeTab == 1) && (
                                                <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen, Styles.marginTop14]}>
                                                    {I18n.t('achievements')}
                                                </Text>
                                            )
                                        }
                                    </View>

                                    {/* achievements  */}
                                    {
                                        (activeTab == 1) && (
                                            <View style={[Styles.width272, Styles.row, Styles.spaceAround, Styles.paddingTop13, Styles.alignSelfCenter]}>

                                                <View style={[Styles.marginBottom16, Styles.flexOne, Styles.flexWrap]}>
                                                    <View style={[Styles.alignItemsCenter, Styles.height62]}>
                                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                                            <Image source={require('../../../Assets/images/lit.png')}
                                                                resizeMode="contain"
                                                                style={[Styles.heightWidth16]} />
                                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                {earnPointData.completed_course}
                                                            </Text>
                                                        </View>
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter, Styles.flexWrap]}>
                                                            {I18n.t('completed_courses')}
                                                        </Text>
                                                    </View>
                                                    <View style={[Styles.alignItemsCenter]}>
                                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                                            <Image source={require('../../../Assets/images/lit.png')}
                                                                resizeMode="contain"
                                                                style={[Styles.heightWidth16]} />
                                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                {earnPointData.birthday}
                                                            </Text>
                                                        </View>
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                                            {I18n.t('milestone_birthday')}
                                                        </Text>
                                                    </View>
                                                </View>

                                                <View style={[Styles.width20]} />

                                                <View style={[Styles.marginBottom16, Styles.flexOne, Styles.flexWrap]}>
                                                    <View style={[Styles.alignItemsCenter, Styles.height62]}>
                                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                                            <Image source={require('../../../Assets/images/lit.png')}
                                                                resizeMode="contain"
                                                                style={[Styles.heightWidth16]} />
                                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                {earnPointData.video_watched}
                                                            </Text>
                                                        </View>
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                                            {I18n.t('videos_watched')}
                                                        </Text>
                                                    </View>

                                                    <View style={[Styles.alignItemsCenter]}>
                                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                                            <Image source={require('../../../Assets/images/lit.png')}
                                                                resizeMode="contain"
                                                                style={[Styles.heightWidth16]} />
                                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                {earnPointData.sales}
                                                            </Text>
                                                        </View>
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                                            {I18n.t('milestone_sales')}
                                                        </Text>
                                                    </View>
                                                </View>

                                                <View style={[Styles.width20]} />

                                                <View style={[Styles.marginBottom16, Styles.flexOne, Styles.flexWrap]}>
                                                    <View style={[Styles.alignItemsCenter, Styles.height62]}>
                                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                                            <Image source={require('../../../Assets/images/lit.png')}
                                                                resizeMode="contain"
                                                                style={[Styles.heightWidth16]} />
                                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                {earnPointData.completed_quiz}
                                                            </Text>
                                                        </View>
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                                            {I18n.t('completed_quiz')}
                                                        </Text>
                                                    </View>
                                                    <View style={[Styles.alignItemsCenter]}>
                                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                                            <Image source={require('../../../Assets/images/lit.png')}
                                                                resizeMode="contain"
                                                                style={[Styles.heightWidth16]} />
                                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                {earnPointData.other}
                                                            </Text>
                                                        </View>
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                                            {I18n.t('other')}
                                                        </Text>
                                                    </View>
                                                </View>
                                            </View>
                                        )
                                    }

                                    {/* redeem button */}
                                    {
                                        ((activeTab == 1 && earnPointData.total_points != 0) || (activeTab == 2 && scannedInvoicesData?.total_points != 0)) &&
                                        <PrimaryButton
                                            type={1}
                                            label={I18n.t('redeem_points')}
                                            loading={false}
                                            buttonStyle={[Styles.height40, Styles.marginHorizontal24, activeTab == 2 && [Styles.marginTop32]]}
                                            buttonTextStyle={[Styles.fontSize16, Styles.lineHeight16]}
                                            onPress={_handleRedeem} />
                                    }
                                </ImageBackground>

                                {
                                    (activeTab == 1) ? (
                                        <View>
                                            {
                                                (Object.keys(customKPIData).length != 0) && (
                                                    <View style={[Styles.marginTop16, Styles.backgroundColorVeryLightPink, Styles.padding8, Styles.borderRadius16]}>

                                                        {/* points */}
                                                        <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom6]}>
                                                            <View style={[Styles.rowCenter]}>
                                                                <Image source={require('../../../Assets/images/star.png')}
                                                                    resizeMode={'contain'}
                                                                    style={[Styles.heightWidth28, Styles.marginRight8]} />

                                                                <Text style={[Styles.playfairDisplayBold, Styles.fontSize14, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                                                    {I18n.t('current_competitions')}
                                                                </Text>
                                                            </View>

                                                            <View style={[Styles.rowCenter]}>
                                                                {
                                                                    customKPIData?.points > 0 && (
                                                                        <Image source={require('../../../Assets/images/lit.png')}
                                                                            resizeMode={'contain'}
                                                                            style={[Styles.heightWidth16]} />
                                                                    )
                                                                }
                                                                <Text style={[Styles.notoSansBold, Styles.fontSize14, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                                                    {customKPIData?.points} <Text style={[Styles.notoSansRegular, Styles.fontSize12]}>{I18n.t('points')}</Text>
                                                                </Text>
                                                            </View>
                                                        </View>

                                                        {/* title, start and end dates */}
                                                        <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginBottom12]}>
                                                            <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorBlack, Styles.flexTwo]}>
                                                                {customKPIData?.title}
                                                            </Text>

                                                            <Text style={[Styles.playfairDisplayRegular, Styles.fontSize12, Styles.lineHeight18, Styles.colorDarkJungleGreen, Styles.textAlignRight, Styles.flexTwo]}>
                                                                {I18n.t('from')}:{' '}<Text style={[Styles.notoSansMedium]}>{customKPIData?.start_date}</Text>{'  '}{I18n.t('to')}:{' '}<Text style={[Styles.notoSansMedium]}>{customKPIData?.end_date}</Text>
                                                            </Text>
                                                        </View>

                                                        {/* product name and target */}
                                                        <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                                                            <Text style={[Styles.playfairDisplayRegular, Styles.fontSize12, Styles.lineHeight18, Styles.colorDarkJungleGreen, Styles.fullWidth70]}>
                                                                {I18n.t('target_product')}:{' '}<Text style={[Styles.notoSansMedium]}>{customKPIData?.product_name}</Text>
                                                            </Text>

                                                            <Text style={[Styles.playfairDisplayRegular, Styles.fontSize12, Styles.lineHeight18, Styles.colorDarkJungleGreen]}>
                                                                {I18n.t('sales_target')}:{' '}<Text style={[Styles.notoSansMedium]}>{customKPIData?.target}</Text>
                                                            </Text>
                                                        </View>
                                                    </View>
                                                )
                                            }

                                            {
                                                (earnPointData.total_points != 0) &&
                                                //  point break down 
                                                <View style={[Styles.borderWidth2, Styles.borderColorMercury, Styles.borderRadius16, Styles.padding16, Styles.marginTop16]}>
                                                    <Text style={[Styles.playfairDisplayMedium, Styles.fontSize16, Styles.lineHeight16, Styles.colorBlack]}>
                                                        {I18n.t('points_earned_breakdown')}
                                                    </Text>

                                                    {/* points earned bar */}
                                                    <View style={[Styles.row, Styles.fullWidth, Styles.height24, Styles.marginTop16, Styles.borderRadius16]}>
                                                        {
                                                            POINT_EARN.map((item, index) => {
                                                                return (
                                                                    <View key={index} style={[Styles.fullHeight, (index == firstItem) && [Styles.borderBottomLeftRadius4, Styles.borderTopLeftRadius4], (index == lastItem) && [Styles.borderBottomRightRadius4, Styles.borderTopRightRadius4], { backgroundColor: item.color, width: item.percentage + '%' }]} />
                                                                )

                                                            })
                                                        }
                                                    </View>

                                                    {/* point break list */}
                                                    <View style={[Styles.marginTop16]}>
                                                        <FlatList data={POINT_EARN}
                                                            bounces={false}
                                                            horizontal={false}
                                                            overScrollMode={'never'}
                                                            showsHorizontalScrollIndicator={false}
                                                            keyExtractor={(item, index) => `key_${index}`}
                                                            renderItem={({ item, index }) => {
                                                                return (
                                                                    <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom12]}>
                                                                        {/* color */}
                                                                        <View style={[Styles.heightWidth16, Styles.borderRadius4, Styles.marginRight4, { backgroundColor: item.color }]} />
                                                                        {/* name */}
                                                                        <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.colorDavyGrey]}>
                                                                            {I18n.t(item.name)}
                                                                        </Text>
                                                                        {/* percentage */}
                                                                        <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.colorDarkJungleGreen, Styles.marginLeft8]}>
                                                                            {I18nManager.isRTL ? '%' : ''}{item.percentage}{!I18nManager.isRTL ? '%' : ''}
                                                                        </Text>
                                                                    </View>
                                                                );
                                                            }} />
                                                    </View>
                                                </View>
                                            }
                                        </View>
                                    ) : (
                                        <View>
                                            {
                                                scannedInvoicesList.length != 0 &&
                                                <>
                                                    <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight16, Styles.colorDarkJungleGreen, Styles.marginVertical16]}>
                                                        Scanned activity
                                                    </Text>
                                                    <>
                                                        {
                                                            scannedInvoicesList?.map((item, index) => {
                                                                return (
                                                                    <TouchableOpacity key={index}
                                                                        activeOpacity={CONSTANTS.activeOpacity}
                                                                        onPress={() => _invoiceDetails(item?.ocr_id)}
                                                                        style={[Styles.paddingHorizontal14, Styles.paddingVertical8, Styles.borderRadius16, Styles.borderWidth2, Styles.borderColorMercury]}>
                                                                        <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.colorDarkJungleGreen]}>
                                                                            Added on: {item?.date}
                                                                        </Text>

                                                                        <View style={[Styles.marginTop4, Styles.rowCenter, Styles.spaceBetween]}>
                                                                            <View style={[]}>
                                                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                                                                    Invoice ID
                                                                                </Text>
                                                                                <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.colorDarkJungleGreen, Styles.marginTop4]}>
                                                                                    {item?.invoice_id}
                                                                                </Text>
                                                                            </View>
                                                                            <View style={[]}>
                                                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                                                                    Sales unit
                                                                                </Text>
                                                                                <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.colorDarkJungleGreen, Styles.marginTop4]}>
                                                                                    {item?.sales_quantity}
                                                                                </Text>
                                                                            </View>
                                                                            <View style={[]}>
                                                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                                                                    Reward points
                                                                                </Text>
                                                                                <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop4]}>
                                                                                    <Image source={require('../../../Assets/images/lit.png')}
                                                                                        resizeMode="contain"
                                                                                        style={[Styles.heightWidth16]} />
                                                                                    <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.colorDarkJungleGreen]}>
                                                                                        {item?.points}
                                                                                    </Text>
                                                                                </View>
                                                                            </View>
                                                                        </View>
                                                                    </TouchableOpacity>
                                                                )
                                                            })
                                                        }
                                                    </>
                                                </>
                                            }
                                        </View>
                                    )
                                }
                            </View>
                    }
                </View>
            </ScrollView >
        </SafeAreaView >
    )
}