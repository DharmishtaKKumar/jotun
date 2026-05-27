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
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar"
import { CustomNavigation, ActivityIndicators } from "../../Components/Other";
import { PrimaryButton } from "../../Components/Button";
import { AuthContext, I18n } from "../../../Navigator/router";
import { TouchableOpacity } from "react-native";
import { PreviewInvoiceModal } from "../../Components/Modal";
import { Store } from "../../../Store";

// point earn data
const POINT_EARN = [
    {
        id: 1,
        name: 'quiz',
        percentage: 0,
        color: '#718AD1',
        points: 0
    },
    {
        id: 2,
        name: 'course',
        percentage: 0,
        color: '#4A6AC5',
        points: 0
    },
    {
        id: 3,
        name: 'video',
        percentage: 0,
        color: '#324D99',
        points: 0
    },
    {
        id: 4,
        name: 'sale',
        percentage: 0,
        color: '#718BF2',
        points: 0
    },
    {
        id: 5,
        name: 'birthday',
        percentage: 0,
        color: '#4A6BD6',
        points: 0
    },
    {
        id: 6,
        name: 'other',
        percentage: 0,
        color: '#324D78',
        points: 0
    },
];

// tabs data
const TABS = [
    {
        id: 1,
        label: 'sales_points'
    },
    {
        id: 2,
        label: 'training_points'
    },

    {
        id: 3,
        label: 'bonus_points'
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
    const [competitionData, setCompetitionData] = useState([]);
    const [firstItem, setFirstItem] = useState(null);
    const [lastItem, setLastItem] = useState(null);
    const [customKPIData, setCustomKPIData] = useState({});
    const [activeTab, setActiveTab] = useState(1);
    const [scannedInvoicesData, setScannedInvoicesData] = useState({});
    const [scannedInvoicesList, setScannedInvoicesList] = useState([]);
    const [showScannedDoc, setShowScannedDoc] = useState(false);
    const [invoiceUrl, setInvoiceUrl] = useState('');
    const [userData, setUserData] = useState(Store.getState().Reducer.USER_DATA);
    const [bonusData, setBonusData] = useState([]);

    useEffect(() => {
        if (activeTab == 2) {
            _getMyPoints();
        } else if (activeTab == 1) {
            _getScannedInvoicesData();
        } else if (activeTab == 3) {
            _getBonusData();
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

    function _showInvoice(data) {
        console.log("DATA :: ", data)
        setInvoiceUrl(data?.invoice_url ?? '');
        setShowScannedDoc(true);
    }

    // API - handling favourite
    async function _getMyPoints() {
        let get = true;
        let api = "profile/reward-tracking";
        let params = null;
        try {
            setScreenLoading(true);
            let response = await Service(get, api, params);
            console.log(api, 'response |', JSON.stringify(response));

            if (response.status_code == 200) {
                setEarnPointData(response.data.data);
                setCompetitionData(response.data.competition);
                const breakdown_point = response.data.data.points_breakdown;
                console.log("breakdown_point ", breakdown_point)

                Object.values(breakdown_point).forEach((item, index) => {
                    if (POINT_EARN[index]) {
                        POINT_EARN[index].percentage = item.percentage;
                        POINT_EARN[index].points = item.points;
                    }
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
            console.log(api, 'response ===============|', JSON.stringify(response));

            if (response.status_code == 200) {
                setScannedInvoicesData(response.data);
                setScannedInvoicesList(response.data?.data);
            }
            setScreenLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    //API- to get the bonus data
    const _getBonusData = async () => {
        let is_get = true;
        let api = 'profile/bonus-points';
        let params = null;

        try {
            setScreenLoading(true);
            let response = await Service(is_get, api, params);
            console.log(api, 'response', JSON.stringify(response));

            if (response.status_code == 200) {
                setBonusData(response.data);
            }
            setScreenLoading(false);
        } catch (error) {
            console.log(api, 'catch error |', error);
        }
    }

    return (
        // <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
        //     forceInset={CONSTANTS.forceInset}>
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue]}
                    edges={['top']}
                    forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            <CustomNavigation title={I18n.t('my_points')} back_navigation={true} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
         style={[Styles.fullHeight, Styles.backgroundColorWhite]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.height32, Styles.backgroundColorNavyBlue]} />


                {/* my points  data  */}
                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.padding16, { marginTop: -32 }]}>

                    {/* as per figma comment */}
                    {/* <Text style={[Styles.notoSansMedium, Styles.fontSize14, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                        Rewards
                    </Text> */}
                    <View style={[Styles.alignItemsFlexEnd, Styles.justifyFlexEnd, Styles.rowCenter]}>
                        <Text style={[Styles.fontSize10, Styles.lineHeight12, Styles.notoSansMedium, Styles.colorDarkJungleGreen]}>
                           Total redeemable point{' '}
                        </Text>
                        <Text style={[Styles.fontSize16, Styles.lineHeight22, Styles.notoSansSemiBold, Styles.colorCarminePink]}>
                            {activeTab == 1 ? scannedInvoicesData.total_redeemable_points : activeTab == 2 ? earnPointData.total_redeemable_points : bonusData.total_redeemable_points}
                        </Text>
                    </View>

                    <View style={[Styles.rowCenter, Styles.marginTop16, Styles.marginBottom24]}>
                        {
                            TABS.map((item, index) => {
                                let is_selected = item.id == activeTab;
                                return (
                                    <TouchableOpacity key={index}
                                        activeOpacity={CONSTANTS.activeOpacity}
                                        onPress={() => setActiveTab(item.id)}
                                        style={[Styles.padding8, Styles.borderRadius4, Styles.marginRight8, is_selected ? [{ backgroundColor: '#EDBE46' }] : { borderColor: 'rgba(134, 150, 187, 1)', borderRadius: 8, borderWidth: 1 }]}>
                                        <Text style={[Styles.notoSansSemiBold, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                                            {I18n.t(item.label)}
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
                                <ImageBackground source={require('../../../Assets/images/game_score_image.png')}
                                    // resizeMode="contain"
                                    style={[Styles.width328, Styles.paddingVertical16]}
                                    imageStyle={[Styles.borderRadius16]}>

                                    <Image source={require('../../../Assets/images/stars_three.png')} resizeMode="contain"
                                        style={[Styles.height20, Styles.Width59, Styles.alignSelfCenter]} />

                                    <View style={[Styles.center, Styles.marginTop16]}>
                                        <Text style={[Styles.notoSansBold, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                            {I18n.t('total_earned_points')}
                                        </Text>
                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop4]}>
                                            {/* <Image source={require('../../../Assets/images/lit.png')}
                                                resizeMode="contain"
                                                style={[Styles.heightWidth24]} /> */}
                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize24, Styles.colorCarminePink]}>
                                                {activeTab == 2 ? earnPointData.total_points : activeTab == 1 ? scannedInvoicesData?.total_points : bonusData.total_points}
                                            </Text>
                                        </View>

                                        {
                                            (activeTab == 2 || true) && (
                                                <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen, Styles.marginTop14]}>
                                                    {activeTab == 3 ? I18n.t('rewards') : I18n.t('achievements')}
                                                </Text>
                                            )
                                        }
                                    </View>

                                    {/* achievements  */}
                                    {
                                        (activeTab == 2) && (
                                            <View style={[Styles.width272, Styles.row, Styles.spaceAround, Styles.paddingTop13, Styles.alignSelfCenter]}>

                                                <View style={[Styles.marginBottom16]}>
                                                    <View style={[Styles.alignItemsCenter, Styles.height62]}>
                                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                                            {/* <Image source={require('../../../Assets/images/lit.png')}
                                                                resizeMode="contain"
                                                                style={[Styles.heightWidth16]} /> */}
                                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                {earnPointData.completed_course}
                                                            </Text>
                                                        </View>
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter, Styles.flexWrap]}>
                                                            {I18n.t('completed_courses')}
                                                        </Text>
                                                    </View>
                                                    {
                                                        earnPointData.birthday != 0 && false &&
                                                        <View style={[Styles.alignItemsCenter]}>
                                                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                                                {/* <Image source={require('../../../Assets/images/lit.png')}
                                                                resizeMode="contain"
                                                                style={[Styles.heightWidth16]} /> */}
                                                                <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                    {earnPointData.birthday}
                                                                </Text>
                                                            </View>
                                                            <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                                                {I18n.t('milestone_birthday')}
                                                            </Text>
                                                        </View>
                                                    }

                                                </View>

                                                <View style={[Styles.width20]} />

                                                <View style={[Styles.marginBottom16]}>
                                                    <View style={[Styles.alignItemsCenter, Styles.height62]}>
                                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                                            {/* <Image source={require('../../../Assets/images/lit.png')}
                                                                resizeMode="contain"
                                                                style={[Styles.heightWidth16]} /> */}
                                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                {earnPointData.video_watched}
                                                            </Text>
                                                        </View>
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                                            {I18n.t('videos_watched')}
                                                        </Text>
                                                    </View>

                                                    {earnPointData.sales != 0 && false &&
                                                        <View style={[Styles.alignItemsCenter]}>
                                                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                                                {/* <Image source={require('../../../Assets/images/lit.png')}
                                                                resizeMode="contain"
                                                                style={[Styles.heightWidth16]} /> */}
                                                                <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                    {earnPointData.sales}
                                                                </Text>
                                                            </View>
                                                            <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                                                {I18n.t('milestone_sales')}
                                                            </Text>
                                                        </View>
                                                    }

                                                </View>

                                                <View style={[Styles.width20]} />

                                                <View style={[Styles.marginBottom16]}>
                                                    <View style={[Styles.alignItemsCenter, Styles.height62]}>
                                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                                            {/* <Image source={require('../../../Assets/images/lit.png')}
                                                                resizeMode="contain"
                                                                style={[Styles.heightWidth16]} /> */}
                                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                {earnPointData.completed_quiz}
                                                            </Text>
                                                        </View>
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                                            {I18n.t('completed_quizzes')}
                                                        </Text>
                                                    </View>

                                                    {earnPointData.other != 0 && false &&
                                                        <View style={[Styles.alignItemsCenter]}>
                                                            <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                                                {/* <Image source={require('../../../Assets/images/lit.png')}
                                                                resizeMode="contain"
                                                                style={[Styles.heightWidth16]} /> */}
                                                                <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                    {earnPointData.other}
                                                                </Text>

                                                            </View>
                                                            <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                                                {I18n.t('other')}
                                                            </Text>
                                                        </View>
                                                    }


                                                </View>
                                            </View>
                                        )
                                    }


                                    {
                                        (activeTab == 1) && (
                                            <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop13, Styles.paddingHorizontal16]}>

                                                <View style={[Styles.marginBottom16, Styles.flexOne]}>
                                                    <View style={[Styles.alignItemsCenter, Styles.height62]}>
                                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                                            {/* <Image source={require('../../../Assets/images/lit.png')}
                                                                resizeMode="contain"
                                                                style={[Styles.heightWidth16]} /> */}
                                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                {scannedInvoicesData.premium_sales}
                                                            </Text>
                                                        </View>
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter, Styles.flexWrap]}>
                                                            {/* OCR */}Premium sales
                                                        </Text>
                                                    </View>

                                                </View>

                                                <View style={[Styles.width20]} />

                                                <View style={[Styles.marginBottom16, Styles.flexOne]}>
                                                    <View style={[Styles.alignItemsCenter, Styles.height62]}>
                                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                                            {/* <Image source={require('../../../Assets/images/lit.png')}
                                                                resizeMode="contain"
                                                                style={[Styles.heightWidth16]} /> */}
                                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                {scannedInvoicesData.normal_sales}
                                                            </Text>
                                                        </View>
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                                          {I18n.t('regular_sales')}
                                                        </Text>
                                                    </View>

                                                </View>

                                                <View style={[Styles.width20]} />

                                                {/* <View style={[Styles.marginBottom16, Styles.flexOne]}>
                                                    <View style={[Styles.alignItemsCenter, Styles.height62]}>
                                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                              
                                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                {earnPointData.completed_quiz}
                                                            </Text>
                                                        </View>
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                                            Others
                                                        </Text>
                                                    </View>
                                                </View> */}
                                            </View>
                                        )
                                    }

                                    {
                                        (activeTab == 3) && (
                                            <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop13, Styles.paddingHorizontal16]}>

                                                <View style={[Styles.marginBottom16, Styles.flexOne]}>
                                                    <View style={[Styles.alignItemsCenter, Styles.height62]}>
                                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                                            {/* <Image source={require('../../../Assets/images/lit.png')}
                                                                resizeMode="contain"
                                                                style={[Styles.heightWidth16]} /> */}
                                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                {bonusData.birthday_points}
                                                            </Text>
                                                        </View>
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter, Styles.flexWrap]}>
                                                         {I18n.t('birthday_points')}
                                                        </Text>
                                                    </View>

                                                </View>

                                                <View style={[Styles.width20]} />

                                                <View style={[Styles.marginBottom16, Styles.flexOne]}>
                                                    <View style={[Styles.alignItemsCenter, Styles.height62]}>
                                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                                            {/* <Image source={require('../../../Assets/images/lit.png')}
                                                                resizeMode="contain"
                                                                style={[Styles.heightWidth16]} /> */}
                                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                {bonusData.other_points}
                                                            </Text>
                                                        </View>
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                                     {I18n.t('other_points')}
                                                        </Text>
                                                    </View>

                                                </View>

                                                <View style={[Styles.width20]} />

                                                {/* <View style={[Styles.marginBottom16, Styles.flexOne]}>
                                                    <View style={[Styles.alignItemsCenter, Styles.height62]}>
                                                        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginBottom4]}>
                                              
                                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.colorCarminePink]}>
                                                                {earnPointData.completed_quiz}
                                                            </Text>
                                                        </View>
                                                        <Text style={[Styles.notoSansMedium, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                                            Others
                                                        </Text>
                                                    </View>
                                                </View> */}
                                            </View>
                                        )
                                    }

                                    {/* redeem button */}
                                    {
                                        ((activeTab == 2 && earnPointData.total_points != 0) || (activeTab == 1 && scannedInvoicesData?.total_points != 0) || (activeTab == 3 && bonusData.total_points != 0)) &&
                                        // <PrimaryButton
                                        //     type={1}
                                        //     label={I18n.t('redeem_points')}
                                        //     loading={false}
                                        //     buttonStyle={[Styles.height40, Styles.marginHorizontal24, activeTab == 2 && [Styles.marginTop32]]}
                                        //     buttonTextStyle={[Styles.fontSize16, Styles.lineHeight16]}
                                        //     onPress={_handleRedeem} />
                                        <View style={[Styles.marginHorizontal16]}>
                                            <PrimaryButton type={1}
                                                label={I18n.t('redeem_points')}
                                                loading={false}
                                                buttonStyle={[Styles.borderRadius4, { backgroundColor: COLORS.CHROME_YELLOW }]}
                                                buttonTextStyle={[Styles.colorNavy]}
                                                onPress={_handleRedeem} />
                                        </View>
                                    }
                                </ImageBackground>

                                {/* competition card data */}
                                {
                                    activeTab == 2 &&
                                    competitionData?.map((item, index) => {
                                        return (
                                            <>
                                                <View style={[Styles.marginTop16, Styles.borderRadius16, Styles.backgroundColorVeryLightPink, Styles.padding8, Styles.marginBottom8]}>
                                                    <View style={[Styles.rowCenter, Styles.flexTwo]}>
                                                        <View style={[Styles.rowCenter, Styles.flexOne]}>
                                                            <Image source={{ uri: item.image_url }}
                                                                resizeMode={'contain'}
                                                                style={[Styles.heightWidth24, Styles.marginRight8]} />
                                                            <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize14, Styles.lineHeight22, Styles.colorRaisinBlack]}>
                                                                {I18n.t('current_competitions')}
                                                            </Text>
                                                        </View>
                                                    </View>

                                                    <View style={[Styles.paddingTop6, Styles.rowCenter]}>
                                                        <View style={[Styles.flexOne]}>
                                                            <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorBlack]}>
                                                                {item.name}
                                                            </Text>
                                                        </View>
                                                    </View>


                                                    <View style={[Styles.row, Styles.marginTop10]}>
                                                        <View style={[Styles.rowCenter, Styles.flexOne]}>
                                                            <Text style={[Styles.playfairDisplayRegular, Styles.fontSize12, Styles.lineHeight18, Styles.colorRaisinBlack]}>
                                                                From:{' '}<Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorRaisinBlack]}>
                                                                    {item.start_date}{' '}
                                                                </Text>
                                                            </Text>
                                                            <Text style={[Styles.playfairDisplayRegular, Styles.fontSize12, Styles.lineHeight18, Styles.colorRaisinBlack]}>
                                                                To:{' '}<Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorRaisinBlack]}>
                                                                    {item.end_date}
                                                                </Text>
                                                            </Text>
                                                        </View>

                                                        <View style={[Styles.flexOne, Styles.rowCenter, Styles.marginLeft4]}>
                                                            <Text style={[Styles.playfairDisplayRegular, Styles.fontSize12, Styles.lineHeight18, Styles.colorRaisinBlack]}>
                                                                Sales target:{' '}<Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorRaisinBlack]}>
                                                                    {item.sales_target}
                                                                </Text>
                                                            </Text>
                                                        </View>
                                                    </View>


                                                    <View style={[Styles.paddingTop12, Styles.rowCenter, Styles.marginBottom8]}>

                                                        <View style={[Styles.rowCenter, Styles.flexOne]}>

                                                            <Text style={[Styles.notoSansSemiBold, Styles.fontSize14, Styles.lineHeight14, Styles.colorRaisinBlack]}>
                                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.colorRaisinBlack]}>
                                                                    Earn:
                                                                </Text>
                                                                {' '}{item.points}{' '}
                                                            </Text>

                                                            <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight12, Styles.colorRaisinBlack]}>
                                                                points
                                                            </Text>
                                                        </View>

                                                        <View style={[Styles.flexOne]}>
                                                            <Text style={[Styles.playfairDisplayRegular, Styles.fontSize12, Styles.lineHeight18, Styles.colorRaisinBlack]}>
                                                                Target product:{''}   <Text style={[Styles.notoSansMedium, Styles.fontSize12, Styles.lineHeight18, Styles.colorBlack]}>
                                                                    {item.target_product}
                                                                </Text>
                                                            </Text>
                                                        </View>
                                                    </View>
                                                </View>
                                            </>
                                        )
                                    })
                                }

                                {
                                    (activeTab == 2) ? (
                                        <View>
                                            {
                                                (Object.keys(customKPIData)?.length != 0) && (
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
                                                                {/* {
                                                                    customKPIData?.points > 0 && (
                                                                        <Image source={require('../../../Assets/images/lit.png')}
                                                                            resizeMode={'contain'}
                                                                            style={[Styles.heightWidth16]} />
                                                                    )
                                                                } */}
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
                                                                            {I18nManager.isRTL ? '%' : ''}{item.percentage ?? '-'}{!I18nManager.isRTL ? '%' : ''}
                                                                        </Text>
                                                                        <Text style={[Styles.notoSansRegular, Styles.fontSize14, Styles.colorDarkJungleGreen, Styles.marginLeft8]}>
                                                                            | {item?.points ?? '-'} Points
                                                                        </Text>
                                                                    </View>
                                                                );
                                                            }} />
                                                    </View>
                                                </View>
                                            }
                                        </View>
                                    ) : activeTab == 1 ? (
                                        <View>
                                            {
                                                (userData?.country_id != 3 && scannedInvoicesList.length != 0) &&
                                                <>
                                                    <Text style={[Styles.playfairDisplaySemiBold, Styles.fontSize16, Styles.lineHeight16, Styles.colorDarkJungleGreen, Styles.marginVertical16]}>
                                              {I18n.t('scanned_activity')}
                                                    </Text>
                                                    <>
                                                        {
                                                            scannedInvoicesList?.map((item, index) => {
                                                                return (
                                                                    <TouchableOpacity
                                                                        activeOpacity={CONSTANTS.activeOpacity}
                                                                        onPress={() => _invoiceDetails(item?.ocr_id)}
                                                                        style={[Styles.paddingHorizontal14, Styles.paddingVertical8, Styles.borderRadius16, Styles.borderWidth2, Styles.borderColorMercury, Styles.marginBottom16]}>
                                                                        {userData?.country_id != 3 && <Text style={[Styles.notoSansRegular, Styles.fontSize10, Styles.colorDarkJungleGreen]}>
                                                                            Added on: {item?.date}
                                                                        </Text>}


                                                                        <View style={[Styles.marginTop4, Styles.rowCenter, Styles.spaceBetween]}>
                                                                            <View style={[]}>
                                                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                                                              {I18n.t('invoice_id')}
                                                                                </Text>
                                                                                <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.colorDarkJungleGreen, Styles.marginTop4]}>
                                                                                    {item?.invoice_id}
                                                                                </Text>
                                                                            </View>
                                                                            <View style={[]}>
                                                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                                                                    {I18n.t('sales_unit')}
                                                                                </Text>
                                                                                <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.colorDarkJungleGreen, Styles.marginTop4]}>
                                                                                    {item?.sales_quantity}
                                                                                </Text>
                                                                            </View>
                                                                            <View style={[]}>
                                                                                <Text style={[Styles.notoSansRegular, Styles.fontSize12, Styles.lineHeight16, Styles.colorDarkJungleGreen]}>
                                                                                    {I18n.t('reward_points')}
                                                                                </Text>
                                                                                <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop4]}>
                                                                                    {/* <Image source={require('../../../Assets/images/lit.png')}
                                                                                        resizeMode="contain"
                                                                                        style={[Styles.heightWidth16]} /> */}
                                                                                    <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.colorDarkJungleGreen]}>
                                                                                        {item?.points}
                                                                                    </Text>
                                                                                </View>
                                                                            </View>
                                                                        </View>

                                                                        {
                                                                            userData?.country_id != 3 &&
                                                                            <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                                                                key={index}
                                                                                style={[Styles.paddingTop12]}
                                                                                onPress={() => _showInvoice(item)}>
                                                                                <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.notoSansRegular, Styles.colorPrimary]}>
                                                                                    {I18n.t('view_scanned_invoice')}
                                                                                </Text>
                                                                            </TouchableOpacity>
                                                                        }

                                                                    </TouchableOpacity>
                                                                )
                                                            })
                                                        }
                                                    </>
                                                </>
                                            }
                                        </View>
                                    ) :
                                        <></>
                                }
                            </View>
                    }
                </View>
            </ScrollView >

            {
                (showScannedDoc) &&
                <PreviewInvoiceModal show={showScannedDoc}
                    url={invoiceUrl}
                    onClose={() => setShowScannedDoc(false)} />
            }
        </SafeAreaView >
    )
}