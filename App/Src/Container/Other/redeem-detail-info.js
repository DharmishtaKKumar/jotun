/**
 * File : redeem-detail-info.js
 * Description: redeem detail info screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context,react-native-toast-message
 * Version: 1.1
 */

import React, { useEffect, useState, useContext } from "react";
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, Platform, Image, ImageBackground } from "react-native";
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
import { Clipboard } from "react-native";

export default function RedeemDetailInfo(props) {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [apiLoading, setApiLoading] = useState(false);
    const [redeemSuccessModalVisible, setRedeemSuccessModalVisible] = useState(false);
    const [giftDetail, setDetail] = useState({});

    useEffect(() => {
        _giftDetail();
    }, []);

    //Function to handle the primary button 
    const _handleRedeemButton = () => {
        setRedeemSuccessModalVisible(true);
    }

    // Function - close redeem modal
    function _closeRedeemModal() {
        setRedeemSuccessModalVisible(false);
        navigation.popToTop();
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
        let api = "reward/ygg/purchased_coupons_detail";
        let params = {
            id: props?.route?.params?.data_id,
        };
        try {
            let response = await Service(get, api, params, null, true);
            console.log(api, 'response |', params, response);
            if (response.status_code == 200) {
                setDetail(response.data);
                setScreenLoading(false);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                Toast.show({ type: 'failure', text1: response.message });
                setTimeout(()=>{
                    navigation.goBack();
                }, 3000);
            };
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
            setScreenLoading(false);
        }
    }


    // const source = {
    //     html: `<html>${giftDetail?.details || ''}</html>`
    // };

    const _copyCode = () => {
        Clipboard.setString(giftDetail?.code);
        Toast.show({ type: 'success', text1: I18n.t('code_copied_to_clipboard') });
    }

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
                        <View style={[Styles.flexOne, Styles.center, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32,]}>
                            <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} />
                        </View>
                    ) :
                        (
                            <>

                                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16, Styles.paddingVertical24]}>
                                    <View style={[Styles.rowCenter, Styles.marginRight16, Styles.marginBottom16]}>
                                        <Image source={{uri: giftDetail?.logo}}
                                            resizeMode="contain"
                                            style={[Styles.heightWidth48, Styles.borderRadius48, Styles.marginRight6]} />
                                        <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.playfairDisplayMedium, Styles.colorBlack, Styles.width280]}>
                                            {giftDetail?.brand_name}
                                        </Text>
                                    </View>


                                    <ImageBackground
                                        source={{uri: giftDetail?.cover_image}}
                                        style={[Styles.height148, Styles.width328, Styles.borderRadius16, Styles.marginBottom12]}
                                        imageStyle={[Styles.borderRadius16]}

                                    />

                                    <View style={[Styles.borderRadius16, Styles.paddingHorizontal6, Styles.paddingVertical8, Styles.marginBottom10, Styles.backgroundColorSpanishYellow, Styles.Width148]}>
                                        <Text style={[Styles.fontSize12, Styles.notoSansRegular, Styles.colorWhite, Styles.alignSelfCenter]}>
                                            {I18n.t('expires_on')} {giftDetail?.expiry_date}</Text>
                                    </View>

                                    <Text style={[Styles.fontSize16, Styles.lineHeight20, Styles.playfairDisplayMedium, Styles.colorBlack]}>
                                        {giftDetail?.title}
                                    </Text>

                                    <View style={[Styles.marginTop24,
                                    Styles.borderRadius16,
                                    Styles.backgroundColorLightCream,
                                    Styles.paddingVertical8,
                                    Styles.row, Styles.alignItemsCenter, {
                                        justifyContent: "center",
                                        position: "relative",
                                    },]}>

                                        <Text
                                            style={[
                                                Styles.fontSize14,
                                                Styles.lineHeight18,
                                                Styles.notoSansMedium,
                                                Styles.colorBlack,
                                                Styles.textAlignCenter
                                            ]}
                                        > 
                                        {giftDetail?.code}
                                        </Text>

                                        <TouchableOpacity activeOpacity={CONSTANTS.activeOpacity}
                                            onPress={() => { _copyCode() }}
                                            style={{
                                                position: "absolute",
                                                right: 16,
                                            }}>
                                            <Icon name={'copy'} size={CONSTANTS.Width16}
                                                color={COLORS.PRIMARY_COLOR}
                                            />
                                        </TouchableOpacity>
                                    </View>

                                    <View style={[Styles.marginTop24, Styles.alignItemsCenter]}>
                                        <Text
                                            style={[Styles.fontSize12, Styles.lineHeight18, Styles.notoSansRegular, Styles.colorRaisinBlack, Styles.textAlignCenter]} >
                                            {I18n.t('pin_code')}
                                        </Text>


                                        <Text
                                            style={[Styles.fontSize16, Styles.lineHeight18, Styles.notoSansSemiBold, Styles.colorRaisinBlack, Styles.textAlignCenter]} >
                                            {giftDetail?.pin}
                                        </Text>
                                    </View>

                                    <View style={[Styles.marginTop24, Styles.marginBottom8]}>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight14, Styles.notoSansRegular, Styles.colorRaisinBlack]} >
                                            {I18n.t('how_to_redeem')}
                                        </Text>
                                    </View>

                                    <RenderHTML
                                        contentWidth={CONSTANTS.Width328}
                                        source={{ html: `<html>${giftDetail?.redemption_instructions || ''}</html>` }}
                                        tagsStyles={tagsStyles}
                                        systemFonts={system_fonts}
                                    />


                                    {/* <View style={[Styles.marginTop24, Styles.marginBottom8]}>
                                        <Text style={[Styles.fontSize14, Styles.lineHeight14, Styles.notoSansRegular, Styles.colorRaisinBlack]} >
                                            Terms of use
                                        </Text>
                                    </View>

                                    <Text style={[Styles.fontSize12, Styles.lineHeight18, Styles.notoSansRegular, Styles.colorThunder]} >
                                        Go to www.amazon.com or open the Amazon mobile app.
                                    </Text> */}
                                </View>
                            </>
                        )
                }

            </ScrollView>
            {
                screenLoading == false && false &&
                <View style={[screenLoading == true ? Styles.backgroundColorPrimary : Styles.backgroundColorWhite, Styles.marginHorizolntal16, Styles.marginlBottom24]}>
                    <View style={[Styles.marginHorizontal16, Styles.marginBottom24]}>
                        <PrimaryButton type={1}
                            label={I18n.t('redeem_now')}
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
                        onClose={_closeRedeemModal} />
                )
            }


        </SafeAreaView >
    )
}