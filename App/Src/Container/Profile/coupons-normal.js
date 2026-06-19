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
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { ActivityIndicators, CustomNavigation, Tab } from "../../Components/Other";
import { CouponCard, EmptyList, RedemptionHistoryCard } from "../../Components/Cards";
import { RedeemStatusModal } from "../../Components/Modal";
import { Service } from "../../../Service";
import { AuthContext, I18n } from "../../../Navigator/router";
import { PrimaryButton } from "../../Components/Button";

export default function CouponsNormalRedemptionsListing() {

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
    const [redeemStatusModalVisible, setRedeemStatusModalVisible] = useState(false);
    const [rewardData, setRewardData] = useState([]);
    const [historyData, setHistoryData] = useState([]);
    const [redeemPoints, setRedeemPoints] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    // initial get data
    useEffect(() => {
        if (selectedTab == 1) {
            _getRewardsData();
        } else {
            _getHistoryData();
        }

        console.log("PAGE ::: ", pageNum)
    }, [selectedTab, pageNum]);

    // Function - handling tab
    const _handleTab = (id) => {
        if (screenLoading || id == selectedTab) return;      // when already calling api or same tab pressed
        setSelectedTab(id);
        setScreenLoading(true);
        if (id == 2) {                  // for history tab
            setPageNum(1);
            setHistoryEndReached(false);
            setHistoryData([]);
        }
    }

    // Function - handling page numbers for history listing
    const _handlePagination = () => {
        console.log("historyEndReached && !screenLoading", historyEndReached, screenLoading)
        if (!historyEndReached && !screenLoading) {
            setScreenLoading(true);
            setPageNum(pageNum + 1);
        }
    }

    // Function - close redeem modal
    function _closeRedeemModal() {
        setRedeemStatusModalVisible(false);
    }

    // Function - navigating to home
    const _backToHome = () => {
        _closeRedeemModal();
        navigation.popToTop();
        navigation.navigate('home');
    }

    // API Function - get reward data
    async function _getRewardsData() {
        let get = true;
        let api = "reward/get";
        let params = null;

        try {
            let response = await Service(get, api, params);
            console.log('reward data  ::>', JSON.stringify(response));

            if (response.status_code == 200) {
                setRewardData(response.data);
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

    // API Function -get rewards history
    async function _getHistoryData() {
        let get = false;
        let api = "reward/history";
        let params = {
            "page_num": pageNum,
            "page_size": 10
        };
        try {
            let response = await Service(get, api, params);
            console.log(api, 'response |', JSON.stringify(response));

            if (response.status_code == 200) {
                setHistoryData([...historyData, ...response.data]);
                if (response.data.length == 0) {
                    setHistoryEndReached(true);
                } else if (response.status_code == 401) {
                    signOut();
                    setHistoryEndReached(true);
                } else {
                    setHistoryEndReached(true);
                    console.log('api response error');
                }
            } else {
                setHistoryEndReached(true);
            }
            setScreenLoading(false);
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }

    // API Function - handle redeem 
    async function _handleRedeem(data) {
        let offer_points = data.offer_points.replace(/,/g, "");
        let get = false;
        let api = "reward/redeem";
        let params = {
            id: data.offer_id,
            points: offer_points
        };
        try {
            let response = await Service(get, api, params);
            console.log(api, 'response |', params, JSON.stringify(response));
            if (response.status_code == 200) {
                setRedeemPoints(offer_points);
                setRedeemStatusModalVisible(true);
            } else if (response.status_code == 401) {
                signOut();
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            };
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }

    }

    return (
        // <SafeAreaView style={p[Styles.flexOne, Styles.backgroundColorNavyBlue, { paddingBottom: -insets.bottom }]}
        //     forceInset={CONSTANTS.forceInset}>
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorNavyBlue]}
                    edges={['top']}
                    forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={I18n.t('rewards_request')} back_navigation={true} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
       style={[Styles.fullHeight, Styles.backgroundColorWhite]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorNavyBlue, Styles.paddingHorizontal16]}>
                    <View style={[Styles.height32, Styles.backgroundColorPrimary]} />
                </View>



                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16, Styles.paddingVertical24]}>

                    {
                        selectedTab == 1 &&
                        <View style={[Styles.alignSelfCenter, Styles.paddingBottom16]}>
                            <Text style={[Styles.notoSansMedium, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                {I18n.t('you_have')}{' '}<Text style={[Styles.notoSansSemiBold, Styles.fontSize16, Styles.lineHeight22, Styles.colorCarminePink]}>
                                    {rewardData.points ?? '-'}{' '}
                                </Text>
                                {I18n.t('points_to_redeem')}
                            </Text>
                        </View>
                    }
                    {
                        isPaused != true &&
                        <View style={[Styles.rowCenter, Styles.marginBottom24]}>
                            <Tab type={2}
                                background_color={COLORS.CHROME_YELLOW}
                                icon={'redeem-ticket'}
                                item={I18n.t('redeem')}
                                isActive={selectedTab == 1}
                                onPress={() => _handleTab(1)} />

                            <Tab type={2}
                                background_color={COLORS.CHROME_YELLOW}
                                icon={'clock'}
                                item={I18n.t('history')}
                                isActive={selectedTab == 2}
                                onPress={() => _handleTab(2)} />
                        </View>
                    }

                    {
                        screenLoading == true ? (
                            <ActivityIndicators />
                        ) : (

                            isPaused ? (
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
                            ) : selectedTab == 1 ? (
                                < Fragment >
                                    <View style={[Styles.height100, Styles.row, Styles.spaceBetween, Styles.padding12, Styles.borderRadius16, Styles.backgroundColorOasis, Styles.marginBottom24]}>
                                        <View>
                                            <Text style={[Styles.playfairDisplayRegular, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                                {I18n.t('total_points_to_redeem')}
                                            </Text>
                                            <View style={[Styles.rowCenter, Styles.marginTop4]}>
                                                {/* <Image source={require('../../../Assets/images/lit.png')}
                                                    resizeMode="contain"
                                                    style={[Styles.heightWidth24, Styles.marginRight4]} /> */}
                                                <Text style={[Styles.notoSansSemiBold, Styles.fontSize24, Styles.colorCarminePink]}>
                                                    {rewardData.points ?? '-'}
                                                </Text>
                                            </View>
                                        </View>

                                        <Image source={require('../../../Assets/images/cup.png')}
                                            resizeMode="contain"
                                            style={[Styles.height90, Styles.Width72, Styles.marginRightMinus12]} />
                                    </View>

                                    <FlatList data={rewardData.offers}
                                        bounces={false}
                                        overScrollMode={'never'}
                                        keyboardShouldPersistTaps={'always'}
                                        showsVerticalScrollIndicator={false}
                                        key={'-'}
                                        keyExtractor={(item, index) => `key_${index}`}
                                        ItemSeparatorComponent={() => <View style={[Styles.marginBottom18]} />}
                                        ListEmptyComponent={() => <EmptyList type={1} />}
                                        renderItem={({ item, index }) => {
                                            return (
                                                <CouponCard data={item}
                                                    onPress={() => _handleRedeem(item)} />
                                            )
                                        }} />
                                </Fragment>
                            ) : (

                                // history section
                                <FlatList data={historyData}
                                    bounces={false}
                                    overScrollMode={'never'}
                                    keyboardShouldPersistTaps={'always'}
                                    showsVerticalScrollIndicator={false}
                                    key={'_'}
                                    keyExtractor={(item, index) => `key_${index}`}
                                    ItemSeparatorComponent={() => <View style={[Styles.marginBottom18]} />}
                                    ListEmptyComponent={() => <EmptyList type={2} />}
                                    onEndReached={_handlePagination}
                                    renderItem={({ item, index }) => {
                                        return (
                                            <RedemptionHistoryCard data={item} />
                                        )
                                    }} />
                            )
                        )
                    }
                </View>
            </ScrollView>

            {
                redeemStatusModalVisible == true && (
                    <RedeemStatusModal show={redeemStatusModalVisible}
                        redeemPoints={redeemPoints}
                        onClose={_closeRedeemModal}
                        onHome={_backToHome} />
                )
            }
        </SafeAreaView >
    )
}