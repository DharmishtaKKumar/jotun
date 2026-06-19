/**
 * File : coupons.js
 * Description: coupons and redemptions listing screen
 * Author URI : https://evoqins.com
 * Integrations: @react-navigation/native,react-native-safe-area-context,react-native-toast-message
 * Version: 1.1
 */

import React, { Fragment, useEffect, useState, useContext } from "react";
import { View, Text, ScrollView, FlatList, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';

// manual imports
import { CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { ActivityIndicators, CustomNavigation, Tab } from "../../Components/Other";
import { CouponCard, EmptyList, GiftCard, RedeemRewardCard, RedemptionHistoryCard } from "../../Components/Cards";
import { Service } from "../../../Service";
import { AuthContext, I18n } from "../../../Navigator/router";
import { TouchableOpacity } from "react-native";
import COLOUR from "../../../Theme/colors";
import { PrimaryButton } from "../../Components/Button";

export default function CouponsRedemptionsListing() {

    const REWARD_REDEEM_TAB = [{
        id: 1,
        title: I18n.t('available_coupons'),
    },
    {
        id: 2,
        title: I18n.t('redeemed_coupons')
    }];

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // useContext variable
    const { signOut } = useContext(AuthContext);

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [screenLoading, setScreenLoading] = useState(true);
    const [selectedTab, setSelectedTab] = useState(1);
    const [pageNum, setPageNum] = useState(1);
    const [historyEndReached, setHistoryEndReached] = useState(false);
    const [rewardData, setRewardData] = useState([]);
    const [historyData, setHistoryData] = useState([]);

    // new reward type state
    const [selectedType, setSelectedType] = useState(1);
    const [redeemedData, setRedeemedData] = useState([]);
    const [availablePoints, setAvailablePoints] = useState(null);
    const [currenyPoints, setCurrenyPoints] = useState([]);
    const [isPaused, setIsPaused] = useState(false);

    // conversion rate string from API, e.g. "1 AED = 100 Points"
    const [conversionRate, setConversionRate] = useState('');

    // initial get data
    useEffect(() => {
        setRewardData([]);
        setScreenLoading(true);
        if (selectedType == 1) {
            _getRewardsData();
        } else {
            _getRedeemedData();
        }
    }, [selectedType]);

      // handling resource sub type selection
    const _handleRewardSubType = (id) => {
        setSelectedType(id);
    }

    // Function - navigating to home
    const _backToHome = () => {
        navigation.popToTop();
        navigation.navigate('home');
    }

    //Function to handle the gift detail
    const _handleGiftDetail = (id) => {
        let filter_detail = rewardData.offers.filter((item) => item.brand_id == id);
        navigation.navigate('gift-detail', { data_id: id, data: filter_detail })
    }

    const _handleRedeemInfo = (id) => {
        navigation.navigate('redeem-detail-info', { data_id: id });
    }

    async function _getRewardsData() {
        let get = true;
        let api = "reward/get";
        let params = null;

        try {
            let response = await Service(get, api, params, null, true);
console.log(api,'response', JSON.stringify(response))
            if (response.status_code == 200) {
                setRewardData(response.data);
                setAvailablePoints(response?.data?.total_points ?? '-');
                setCurrenyPoints(response?.data?.wallet_values??[])
                setConversionRate(response?.data?.conversion_rate ?? '');
                setIsPaused(response.data.reward_enabled == false);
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

     async function _getRedeemedData() {
        let get = true;
        let api = "reward/ygg/purchased_coupons";
        let params = null;

        try {
            let response = await Service(get, api, params, null, true);

            if (response.status_code == 200) {
                setRedeemedData(response.data);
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

    // Header (points + sub-type tabs) rendered above the list, scrolls with it
    const _renderRewardHeader = () => (
        <View style={[Styles.marginVertical16]}>
            {
                (availablePoints !== null && availablePoints !== undefined && availablePoints !== '') && (isPaused != true) &&
                    <View style={[Styles.marginBottom16, Styles.marginHorizontal8]}>
                        {/* one Text node so the whole line wraps across rows and stays centered */}
                        <Text style={[Styles.fontSize16, Styles.notoSansMedium, Styles.lineHeight17, Styles.colorBlack, Styles.textAlignCenter]}>
                            {I18n.t('you_have')}{' '}
                            <Text style={[Styles.colorLogoRed]}>
                                {availablePoints}{' '}
                            </Text>
                            {I18n.t('points_to_redeem')}
                        </Text>
                        {
                            // conversion rate line from API, e.g. "Conversion Rate: 1 AED = 100 Points"
                            conversionRate !== '' && conversionRate !== null && conversionRate !== undefined &&
                            <Text style={[Styles.fontSize10, Styles.notoSansRegular, Styles.lineHeight16, Styles.colorBlack, Styles.textAlignCenter, Styles.marginTop4]}>
                                {`Conversion Rate: ${conversionRate}`}
                            </Text>
                        }
                    </View>
            }
            {
                (availablePoints !== null && availablePoints !== undefined && availablePoints !== '') && (isPaused != true) &&
                <View style={[Styles.rowCenter, Styles.marginTop16]}>
                    {
                        REWARD_REDEEM_TAB.map((item, index) => {
                            let is_selected = item.id == selectedType;
                            return (
                                <TouchableOpacity key={index}
                                    activeOpacity={CONSTANTS.activeOpacity}
                                    onPress={() => _handleRewardSubType(item.id)}
                                    style={[Styles.padding8, Styles.borderRadius4, Styles.marginRight8, is_selected ? [{ backgroundColor: '#EDBE46' }] : { borderColor: 'rgba(134, 150, 187, 1)', borderRadius: 8, borderWidth: 1 }]}>
                                    <Text style={[Styles.notoSansSemiBold, Styles.fontSize10, Styles.lineHeight14, Styles.colorDarkJungleGreen]}>
                                        {item.title}
                                    </Text>
                                </TouchableOpacity>
                            )
                        })
                    }
                </View>
            }
        </View>
    );

    // renderItem - available coupons (gift cards)
    const _renderGiftItem = ({ item }) => (
        <View style={[Styles.paddingTop16]}>
            <GiftCard data={item} onPress={(id) => _handleGiftDetail(id)} />
        </View>
    );

    // renderItem - redeemed coupons
    const _renderRedeemItem = ({ item }) => {
        const is_failed = item.status === 'Failed';
        return (
            <View style={[Styles.paddingTop16, is_failed && { opacity: 0.6 }]}>
                <RedeemRewardCard data={item}
                    onPress={(id) => { if (!is_failed) { _handleRedeemInfo(id); } }}
                    type={2} />
                {is_failed && (
                    <View style={[Styles.borderRadius24, Styles.borderWidth1, Styles.paddingHorizontal8, Styles.paddingVertical4, Styles.backgroundColorLightLogoRed, Styles.borderColorLogoRed, { position: 'absolute', top: 28, left: 16 }]}>
                        <Text style={[Styles.fontSize10, Styles.lineHeight14, Styles.notoSansSemiBold, { color: COLOUR.LOGO_RED }]}>
                            {item.status}
                        </Text>
                    </View>
                )}
            </View>
        );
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

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={I18n.t('redeem_rewards')} back_navigation={true} />

            {/* navy strip behind the rounded white sheet */}
            <View style={[Styles.backgroundColorNavyBlue, Styles.paddingHorizontal16]}>
                <View style={[Styles.height32, Styles.backgroundColorNavyBlue]} />
            </View>

            {
                screenLoading == true ? (
                    <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16, Styles.paddingVertical24]}>
                        {_renderRewardHeader()}
                        <ActivityIndicators />
                    </View>
                ) : isPaused ? (
                    <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16, Styles.paddingVertical24]}>
                        <View style={[Styles.flexOne, Styles.justifyCenter, Styles.alignItemsCenter]}>
                            <Image source={require('../../../Assets/images/gift.png')}
                                resizeMode="contain"
                                style={[Styles.height72, Styles.Width72]} />
                            <Text style={[Styles.fontSize16, Styles.marginTop24, Styles.playfairDisplayMedium, Styles.lineHeight22, Styles.colorDarkJungleGreen, Styles.textAlignCenter]}>
                                Currently we under maintenance. {'\n'} Please try again later.
                            </Text>

                            <PrimaryButton type={1}
                                label={I18n.t('back_to_home')}
                                loading={false}
                                buttonStyle={[Styles.marginTop24, Styles.fullWidth, Styles.backgroundColorCromeYellow, Styles.borderRadius4]}
                                onPress={_backToHome} />
                        </View>
                    </View>
                ) : (
                    <FlatList data={selectedType == 1 ? rewardData.offers : redeemedData}
                        style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32]}
                        contentContainerStyle={[Styles.flexGrowOne, Styles.paddingHorizontal16, Styles.paddingTop24, Styles.paddingBottom24]}
                        bounces={false}
                        overScrollMode={'never'}
                        keyboardShouldPersistTaps={'always'}
                        showsVerticalScrollIndicator={false}
                        key={selectedType}
                        keyExtractor={(item, index) => `key_${item?.id ?? item?.brand_id ?? index}`}
                        ListHeaderComponent={_renderRewardHeader}
                        ItemSeparatorComponent={() => <View style={[Styles.marginBottom18]} />}
                        ListEmptyComponent={() => <EmptyList type={1} />}
                        initialNumToRender={8}
                        maxToRenderPerBatch={8}
                        windowSize={7}
                        removeClippedSubviews={true}
                        renderItem={selectedType == 1 ? _renderGiftItem : _renderRedeemItem} />
                )
            }
        </SafeAreaView >
    )
}