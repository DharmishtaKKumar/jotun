/**
 * File : coupons.js
 * Description: coupons and redemptions listing screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context,react-native-toast-message
 * Version: 1.1
 */

import React, { Fragment, useEffect, useState, useContext } from "react";
import { View, Text, ScrollView, FlatList, Platform, Image, ImageBackground } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';
import RenderHTML from 'react-native-render-html';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { ActivityIndicators, CustomNavigation, Tab } from "../../Components/Other";
import { CouponCard, EmptyList, GiftCard, RedemptionHistoryCard } from "../../Components/Cards";
import { RedeemStatusModal, RedeemSuccessModal } from "../../Components/Modal";
import { Service } from "../../../Service";
import { AuthContext, I18n } from "../../../Navigator/router";
import { PrimaryButton } from "../../Components/Button";

export default function GiftDetail(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [brandId, setBrandId] = useState(props.route.params.data_id);
    const [giftBrandDetail, setBrandDetail] = useState(props.route.params.data);
    const [selectedTab, setSelectedTab] = useState(1);
    const [pageNum, setPageNum] = useState(1);
    const [historyEndReached, setHistoryEndReached] = useState(false);
    const [RedeemSuccessModalVisible, setRedeemSuccessModalVisible] = useState(false);
    const [giftDetail, setGiftDetail] = useState([]);

    // initial get data
    useEffect(() => {
        _giftDetail();
    }, []);

    useEffect(() => {
        setBrandId(props.route.params.data_id);
        setBrandDetail(props.route.params.data);
    }, [props.route.params.data_id, props.route.params.data]);


    // Function - close redeem modal
    function _closeRedeemModal() {
        setRedeemSuccessModalVisible(false);
        navigation.popToTop();
    }



    //Function to handle the primary button 
    const _handleRedeemButton = () => {
        setRedeemSuccessModalVisible(true);

    }

    const system_fonts = [
        'PlayfairDisplay-Regular',
        'PlayfairDisplay-Medium',
        'PlayfairDisplay-SemiBold',
        'PlayfairDisplay-Bold'
    ];

    const tagsStyles = {
        body: {
            color: COLORS.BLACK,
        },
        h1: {
            fontFamily: 'PlayfairDisplay-Bold',
            color: COLORS.BLACK,
            margin: 0,
            padding: 0,
            marginBottom: 10,
        },
        h2: {
            fontFamily: 'PlayfairDisplay-Bold',
            color: COLORS.BLACK,
            margin: 0,
            padding: 0,
            marginBottom: 10,
        },
        p: {
            fontFamily: 'PlayfairDisplay-Regular',
            lineHeight: CONSTANTS.Width18,
            color: COLORS.BLACK,
            margin: 0,
            padding: 0,
            marginBottom: 10,
        },
        a: {
            fontFamily: 'PlayfairDisplay-Regular',
            color: COLORS.BLACK,
            textDecorationLine: 'underline',
        },
        li: {
            fontFamily: 'PlayfairDisplay-Regular',
            fontWeight: 'normal',
            marginTop: Platform.OS === "android" ? -2 : 0,
            lineHeight: CONSTANTS.Width16,
            color: COLORS.BLACK,
            marginLeft: CONSTANTS.Width4,
            marginBottom: 8,
        },
        ul: {
            fontFamily: 'PlayfairDisplay-Regular',
            fontSize: CONSTANTS.Width12,
            lineHeight: CONSTANTS.Width14,
            paddingLeft: CONSTANTS.Width16,
        },
        ol: {
            fontFamily: 'PlayfairDisplay-Regular',
            fontSize: CONSTANTS.Width12,
            lineHeight: CONSTANTS.Width14,
            paddingLeft: CONSTANTS.Width16,
        },
    };



    // API Function - handle redeem 
    async function _giftDetail() {
        let get = false;
        let api = "reward/ygg-brands/detail";
        let params = {
            id: brandId,
        };
        try {
            let response = await Service(get, api, params);
            console.log(api, 'response |', params, response);
            if (response.status_code == 200) {
                setGiftDetail(response.data);
                setScreenLoading(false);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setScreenLoading(false);
            };
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setScreenLoading(false);
        }

    }

    const source = {
        html: `<html>${giftDetail?.details || ''}</html>`
    };

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            <CustomNavigation back_navigation={true} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorNavyBlue, Styles.paddingHorizontal16]}>
                    <View style={[Styles.height32, Styles.backgroundColorNavyBlue]} />
                </View>

                {
                    screenLoading == true ? (
                        <ActivityIndicators />
                    ) :
                        (
                            <>
                                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16, Styles.paddingVertical24]}>
                                    <View style={[Styles.rowCenter]}>
                                        <Image source={{ uri: giftDetail.logo }}
                                            resizeMode="contain"
                                            style={[Styles.heightWidth48, Styles.borderRadius48, Styles.marginRight6]} />
                                        <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.playfairDisplayMedium, Styles.colorBlack]}>
                                            {giftBrandDetail[0].brand_name}
                                        </Text>
                                    </View>


                                    <ImageBackground
                                        source={{ uri: giftBrandDetail[0].brand_image }}
                                        style={[Styles.height148, Styles.width328, Styles.borderRadius16, Styles.marginBottom16]}
                                        imageStyle={[Styles.borderRadius16]}

                                    />

                                    <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.playfairDisplayMedium, Styles.colorBlack]}>
                                        {giftDetail.subdesc}
                                    </Text>

                                    <View style={[Styles.paddingTop6]}>
                                        <Text style={[Styles.fontSize12, Styles.lineHeight18, Styles.notoSansRegular, Styles.colorThunder]}>
                                            {giftDetail.title}
                                        </Text>
                                    </View>

                                    <View style={[Styles.marginTop16, Styles.borderRadius8, Styles.backgroundColorIsabelline, Styles.padding8]}>
                                        <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.notoSansRegular, Styles.colorDarkLiver]}>
                                            Redeemable Points
                                        </Text>

                                        <View style={[Styles.rowCenter, Styles.paddingTop4, Styles.paddingBottom12]}>
                                            <Image source={require('../../../Assets/images/lit.png')}
                                                resizeMode="contain"
                                                style={[Styles.heightWidth16]} />
                                            <Text style={[Styles.fontSize12, Styles.lineHeight14, Styles.notoSansSemiBold, Styles.colorCarminePink]}>
                                                50{' '}<Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.notoSansMedium, Styles.colorBlack]}>
                                                    {I18n.t('points')}
                                                </Text>
                                            </Text>
                                        </View>
                                        <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.notoSansRegular, Styles.colorDarkLiver]}>

                                            Redeemable Points
                                        </Text>


                                        <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.notoSansMedium, Styles.colorBlack]}>
                                            {giftDetail.redemption_type}
                                        </Text>

                                        <View style={[Styles.rowCenter, Styles.paddingTop12, Styles.paddingBottom4]}>
                                            <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.notoSansRegular, Styles.colorDarkLiver]}>

                                                Delivery
                                            </Text>
                                        </View>

                                        <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.notoSansMedium, Styles.colorBlack]}>
                                            {giftDetail.delivery}
                                        </Text>
                                    </View>
                                    <View style={[Styles.paddingTop16]}>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight14, Styles.notoSansRegular, Styles.colorBlack]}>
                                            Details
                                        </Text>

                                        <View style={[Styles.paddingTop8]}>
                                            {giftDetail?.details ? (
                                                <RenderHTML
                                                    contentWidth={CONSTANTS.Width}
                                                    source={source}
                                                    baseStyle={{
                                                        fontFamily: 'PlayfairDisplay-Regular',
                                                        fontSize: CONSTANTS.Width12,
                                                        color: COLORS.BLACK,
                                                    }}
                                                    tagsStyles={tagsStyles}
                                                    systemFonts={system_fonts}
                                                    enableCSSInlineProcessing={false}
                                                    defaultTextProps={{ allowFontScaling: false, textBreakStrategy: 'simple' }}
                                                    renderersProps={{
                                                        p: {
                                                            ignoredStyles: ['margin', 'padding'],
                                                        },
                                                    }}
                                                />
                                            ) : (
                                                <Text
                                                    style={[
                                                        Styles.fontSize12,
                                                        Styles.lineHeight18,
                                                        Styles.notoSansRegular,
                                                        Styles.colorThunder,
                                                    ]}
                                                >
                                                    No details available.
                                                </Text>
                                            )}
                                        </View>

                                    </View>

                                </View>
                                <View style={[Styles.backgroundColorWhite, Styles.marginHorizolntal16, Styles.marginlBottom24]}>
                                    <View style={[Styles.marginHorizontal16, Styles.marginBottom24]}>
                                        <PrimaryButton type={1}
                                            label={I18n.t('redeem_now')}
                                            loading={false}
                                            buttonStyle={[Styles.borderRadius4, { backgroundColor: COLORS.CHROME_YELLOW }]}
                                            buttonTextStyle={[Styles.colorNavy]}
                                            onPress={_handleRedeemButton} />
                                    </View>
                                </View>
                            </>
                        )
                }
            </ScrollView>

            {
                RedeemSuccessModalVisible == true && (
                    <RedeemSuccessModal show={RedeemSuccessModalVisible}
                        onClose={_closeRedeemModal} />
                )
            }

        </SafeAreaView >
    )
}