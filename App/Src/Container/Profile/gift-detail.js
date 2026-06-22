/**
 * File : gift-detail.js
 * Description: gift detail and redemptions listing screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context,react-native-toast-message
 * Version: 1.1
 */

import React, { useEffect, useState, useContext } from "react";
import { View, Text, ScrollView, ActivityIndicator, Platform, Image, ImageBackground } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';
import RenderHTML from 'react-native-render-html';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { ActivityIndicators, CustomNavigation, Tab } from "../../Components/Other";
import { CouponCard, EmptyList, GiftCard, RedemptionHistoryCard } from "../../Components/Cards";
import { RedeemPointsModal, RedeemSuccessModal } from "../../Components/Modal";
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
    const [apiLoading, setApiLoading] = useState(false);
    const [brandId, setBrandId] = useState(props.route.params.data_id);
    const [giftBrandDetail, setBrandDetail] = useState(props.route.params.data);
    const [redeemSuccessModalVisible, setRedeemSuccessModalVisible] = useState(false);
    const [RedeemPointModalVisible, setRedeemPointModalVisible] = useState(false);
    const [giftDetail, setGiftDetail] = useState([]);
    const[redeemVoucherId, setRedeemVoucherId] = useState(null);
    const [redeemConversionMessage, setRedeemConversionMessage] = useState('');

    // initial get data
    useEffect(() => {
        _giftDetail();
    }, []);

    useEffect(() => {
        setBrandId(props.route.params.data_id);
        setBrandDetail(props.route.params.data);
    }, [props.route.params.data_id, props.route.params.data]);


    //Function to handle the primary button 
    const _handleRedeemButton = () => {
        setRedeemPointModalVisible(true);
    }

    // Function - close redeem modal
    function _closeRedeemModal() {
        setRedeemSuccessModalVisible(false);
        navigation.navigate('redeem-detail-info', { data_id: Number(redeemVoucherId) });
    }

    //Function to handle the redeem point close 
    const _handleRedeemPointClose = () => {
        setRedeemPointModalVisible(false);
        setApiLoading(false);
    }

    //Function to handle the press of point 
    const _handlePressPoint = (point) => {
        setApiLoading(true);
        _rewardRedeem(point);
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
        let api = "reward/detail";
        let params = {
            id: brandId,
        };
        try {
            let response = await Service(get, api, params, null, true);
            console.log(api, 'response |', params, JSON.stringify(response));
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

    // API Function - handle reward redeem  
    async function _rewardRedeem(points) {
        console.log('brandId: type:', typeof(brandId), points)
        let get = false;
        let api = "reward/redeem";
        let params = {
            id: brandId,
            points: Number(points)
        };
        try {
            let response = await Service(get, api, params, null, true);
            console.log(api, 'response |', params, JSON.stringify(response));
            if (response.status_code == 200) {
                setRedeemPointModalVisible(false);
setRedeemVoucherId(response?.data?.voucher_id);
                setRedeemConversionMessage(response?.data?.conversion_message ?? '');
                setTimeout(() => {
                    setRedeemSuccessModalVisible(true);
                }, 100);
                setApiLoading(false);
            } else if (response.status_code == 401) {
                signOut();
                setApiLoading(false);
            } else {
                setRedeemPointModalVisible(false);
                setTimeout(()=> {
                    Toast.show({ type: 'failure', text1: response.message });
                }, 100);
                setApiLoading(false);

            };
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setApiLoading(false);
        }

    }

    const source = {
        html: `<html>${giftDetail?.details || ''}</html>`
    };

    return (
        // <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
        //     forceInset={CONSTANTS.forceInset}>
<SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue]}
            edges={['top']}
            forceInset={CONSTANTS.forceInset}>
            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            <CustomNavigation back_navigation={true} />
            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
            style={[Styles.fullHeight, Styles.backgroundColorWhite]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorNavyBlue, Styles.paddingHorizontal16]}>
                    <View style={[Styles.height32, Styles.backgroundColorNavyBlue]} />
                </View>


                {
                    screenLoading == true ? (
                        <View style={[Styles.flexOne, Styles.center]}>
                            <ActivityIndicator size={'small'} color={COLORS.WHITE} />
                        </View>
                    ) :
                        (
                            <>

                                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16, Styles.paddingVertical24]}>
                                    <View style={[Styles.rowCenter, Styles.marginRight16, Styles.marginBottom16]}>
                                        <Image source={{ uri: giftDetail?.logo }}
                                            resizeMode="contain"
                                            style={[Styles.heightWidth48, Styles.borderRadius48, Styles.marginRight6]} />
                                        <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.playfairDisplayMedium, Styles.colorBlack, Styles.width280]}>
                                            {giftDetail?.brand_title}
                                        </Text>
                                    </View>


                                    <ImageBackground
                                        source={{ uri: giftBrandDetail[0]?.cover_image }}
                                        style={[Styles.height148, Styles.width328, Styles.borderRadius16, Styles.marginBottom16]}
                                        imageStyle={[Styles.borderRadius16]}

                                    />

                                    <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.playfairDisplayMedium, Styles.colorBlack]}>
                                        {giftDetail?.description}
                                    </Text>

                                    <View style={[Styles.paddingTop6]}>
                                        <Text style={[Styles.fontSize12, Styles.lineHeight18, Styles.notoSansRegular, Styles.colorThunder]}>
                                            {giftDetail?.title}
                                        </Text>
                                    </View>

                                    <View style={[Styles.marginTop16, Styles.borderRadius8, Styles.backgroundColorIsabelline, Styles.padding8]}>
                                        <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.notoSansRegular, Styles.colorDarkLiver]}>
                                            {I18n.t('redeemable_points')}
                                        </Text>

                                        <View style={[Styles.rowCenter, Styles.paddingTop4, Styles.paddingBottom12]}>
                                            {/* <Image source={require('../../../Assets/images/lit.png')}
                                                resizeMode="contain"
                                                style={[Styles.heightWidth16]} /> */}
                                            <Text style={[Styles.fontSize12, Styles.lineHeight14, Styles.notoSansSemiBold, Styles.colorCarminePink]}>
                                                {giftDetail?.points}{' '}<Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.notoSansMedium, Styles.colorBlack]}>
                                                    {I18n.t('points')}
                                                </Text>
                                            </Text>
                                        </View>
                                        <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.notoSansRegular, Styles.colorDarkLiver]}>
                                            {I18n.t('redemption_type')}
                                        </Text>


                                        <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.notoSansMedium, Styles.colorBlack]}>
                                            {giftDetail?.redemption_type}
                                        </Text>

                                        <View style={[Styles.rowCenter, Styles.paddingTop12, Styles.paddingBottom4]}>
                                            <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.notoSansRegular, Styles.colorDarkLiver]}>

                                                {I18n.t('delivery')}
                                            </Text>
                                        </View>

                                        <Text style={[Styles.fontSize12, Styles.lineHeight16, Styles.notoSansMedium, Styles.colorBlack]}>
                                            {giftDetail?.delivery}
                                        </Text>
                                    </View>
                                    {(giftDetail?.details) &&
                                        <View style={[Styles.paddingTop16]}>
                                            <Text style={[Styles.fontSize14, Styles.lineHeight14, Styles.notoSansRegular, Styles.colorBlack]}>
                                                {I18n.t('details')}
                                            </Text>

                                            <View style={[Styles.paddingTop8]}>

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

                                            </View>
                                        </View>
                                    }
                                </View>
                            </>
                        )
                }

            </ScrollView>
            {
                screenLoading == false &&
                <View style={[screenLoading == true ? Styles.backgroundColorPrimary : Styles.backgroundColorWhite, Styles.marginHorizolntal16, Styles.marginlBottom24]}>
                    <View style={[Styles.marginHorizontal16, Styles.marginBottom24]}>
                        <PrimaryButton type={1}
                            label={I18n.t('redeem_now')}
                            // loading={apiLoading}
                            isDisabled={apiLoading}
                            buttonStyle={[Styles.borderRadius4, { backgroundColor: COLORS.CHROME_YELLOW }]}
                            buttonTextStyle={[Styles.colorNavy]}
                            onPress={_handleRedeemButton} />
                    </View>
                </View>
            }

            {
                redeemSuccessModalVisible == true && (
                    <RedeemSuccessModal show={redeemSuccessModalVisible}
                        loading={apiLoading}
                        conversion_message={redeemConversionMessage}
                        onClose={_closeRedeemModal} />
                )
            }

            {
                RedeemPointModalVisible == true && (
                    <RedeemPointsModal show={RedeemPointModalVisible}
                        point_chip_data={giftDetail.denominations}
                        denomination_points={giftDetail.denomination_points}
                        loading={apiLoading}
                        variable_amount={giftDetail.variable_amount}
                        min_value={giftDetail?.min_redemption_points}
                        max_value={giftDetail?.max_redemption_points}
                        onClose={() => _handleRedeemPointClose()}
                        onPress={(point) => _handlePressPoint(point)} />
                )
            }
        </SafeAreaView >
    )
}