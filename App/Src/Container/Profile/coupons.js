/**
 * File : coupons.js
 * Description: coupons and redemptions listing screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-safe-area-context
 * Version: 1.1
 */

import React, { useEffect, useState } from "react";
import { View, Text, StatusBar, ScrollView, TouchableOpacity, FlatList, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import Toast from 'react-native-toast-message';

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation, Tab } from "../../Components/Other";
import { CouponCard, RedemptionHistoryCard } from "../../Components/Cards";
import { RedeemStatusModal } from "../../Components/Modal";
import { Service } from "../../../Service";

const COUPONS = [
    {
        bg_image: require('../../../Assets/images/redeem-bg1.png'),
        points: 10000,
        title: 'Trip to Dubai',
        commence_date: '05/08/2023 04:00',
        expiry_date: '05/08/2024 04:00',
        type: 1,
    },
    {
        bg_image: require('../../../Assets/images/redeem-bg2.png'),
        points: 10000,
        title: 'Lunch for two',
        commence_date: '05/08/2023 04:00',
        expiry_date: '05/08/2024 04:00',
        type: 2,
    },
];

const REDEMPTION_HISTORY = [
    {
        points_redeemed: 100,
        date: '19 Dec 2023',
        note: 'I would like to redeem my points for a reward of my choice.'
    },
    {
        points_redeemed: 25,
        date: '14 Dec 2023',
        note: 'I would like to redeem my points for a reward of my choice.'
    },
    {
        points_redeemed: 700,
        date: '11 Dec 2023',
        note: 'I would like to redeem my points for a reward of my choice.'
    },
    {
        points_redeemed: 40,
        date: '11 Dec 2023',
        note: 'I would like to redeem my points for a reward of my choice.'
    },
];

export default function CouponsRedemptionsListing() {

    // useSafeAreaInsets variable
    const insets = useSafeAreaInsets();

    // navigation variable
    const navigation = useNavigation();

    // useState variables
    const [selectedTab, setSelectedTab] = useState(1);
    const [redeemStatusModalVisible, setRedeemStatusModalVisible] = useState(false);
    const [rewardData, setRewardData] = useState([]);
    const [historyData, setHistoryData] = useState([]);


    // initial get data
    useEffect(() => {
        _getReward();
        _getHistory();
    }, []);

    // Function - handling tab
    const _handleTab = (id) => {
        setSelectedTab(id);
    }


    // Function - close redeem modal
    function _closeRedeemModal() {
        setRedeemStatusModalVisible(true);
    }

    // Function - navigating to home
    const _backToHome = () => {
        _closeRedeemModal();
        navigation.popToTop();
        navigation.navigate('home');
    }

    // API Function - get reward data
    async function _getReward() {
        let get = true;
        let api = "reward/get";
        let params = null;
        try {
            let response = await Service(get, api, params);
            console.log('reward data  ::>', JSON.stringify(response));
            if (response.status_code == 200) {
                console.log('reward data ::=>', response.data);
                setRewardData(response.data);
            } else {
                console.log('this is error');
            };
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }

    // API Function -get rewards history
    async function _getHistory() {
        let get = false;
        let api = "reward/history";
        let params = {
            "page_num": 1,
            "page_size": 10
        };
        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                console.log('get reward history data ::>', response.data);
                setHistoryData(response.data);
            } else {
                console.log('this is error');
            };
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }
    }



    // API Function - handle redeem 
    async function _handleRedeem(data) {
        let offer_points = data.offer_points.replace (/,/g, "");
        console.log('offer_points ::=>',offer_points);
        let get = false;
        let api = "reward/redeem";
        let params = {
            id: 1,
            points: offer_points
        };
        try {
            let response = await Service(get, api, params);
            if (response.status_code == 200) {
                setRedeemStatusModalVisible(true);
            } else {
                Toast.show({ type: 'failure', text1: response.message });
            };
        } catch (err) {
            console.log('Something went wrong while fetching data. ', err);
        }

    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorLogoBlue, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={'Rewards request'} />

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
                style={[Styles.fullHeight]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorPrimary, Styles.paddingHorizontal16]}>
                    <View style={[Styles.height32, Styles.backgroundColorPrimary]} />
                </View>

                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16, Styles.paddingVertical24]}>

                    <View style={[Styles.rowCenter, Styles.marginBottom24]}>
                        <Tab type={2}
                            icon={'redeem-ticket'}
                            item={'Redeem'}
                            isActive={selectedTab == 1}
                            onPress={() => _handleTab(1)} />

                        <Tab type={2}
                            icon={'clock'}
                            item={'History'}
                            isActive={selectedTab == 2}
                            onPress={() => _handleTab(2)} />
                    </View>

                    {
                        selectedTab == 1 && (
                            <View style={[Styles.height100, Styles.row, Styles.spaceBetween, Styles.padding12, Styles.borderRadius16, Styles.backgroundColorOasis, Styles.marginBottom24]}>
                                <View>
                                    <Text style={[Styles.playfairDisplayRegular, Styles.fontSize16, Styles.lineHeight22, Styles.colorDarkJungleGreen]}>
                                        Total points to redeem
                                    </Text>
                                    <View style={[Styles.rowCenter, Styles.marginTop4]}>
                                        <Image source={require('../../../Assets/images/lit.png')}
                                            resizeMode="contain"
                                            style={[Styles.heightWidth24, Styles.marginRight4]} />
                                        <Text style={[Styles.notoSansSemiBold, Styles.fontSize24, Styles.colorCarminePink]}>
                                            {rewardData.points}
                                        </Text>
                                    </View>
                                </View>

                                <Image source={require('../../../Assets/images/cup.png')}
                                    resizeMode="contain"
                                    style={[Styles.height90, Styles.Width72, Styles.marginRightMinus12]} />
                            </View>
                        )
                    }

                    {
                        (selectedTab == 1) ? (
                            <FlatList data={rewardData.offers}
                                bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                showsVerticalScrollIndicator={false}
                                keyExtractor={(item, index) => `key_${index}`}
                                ItemSeparatorComponent={() => <View style={[Styles.marginBottom18]} />}
                                renderItem={({ item, index }) => {
                                    return (
                                        <CouponCard data={item}
                                            onPress={() => _handleRedeem(item)} />
                                    )
                                }} />
                        ) : (
                            <FlatList data={REDEMPTION_HISTORY}
                                bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                showsVerticalScrollIndicator={false}
                                keyExtractor={(item, index) => `key_${index}`}
                                ItemSeparatorComponent={() => <View style={[Styles.marginBottom18]} />}
                                renderItem={({ item, index }) => {
                                    return (
                                        <RedemptionHistoryCard data={item} />
                                    )
                                }} />
                        )
                    }
                </View>
            </ScrollView>

            {
                redeemStatusModalVisible == true && (
                    <RedeemStatusModal show={redeemStatusModalVisible}
                        onClose={_closeRedeemModal}
                        onHome={_backToHome} />
                )
            }
        </SafeAreaView>
    )
}