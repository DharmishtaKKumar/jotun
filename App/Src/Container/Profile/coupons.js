/**
 * File : coupons.js
 * Description: coupons and redemptions listing screen
 * Author URI : https://evoqins.com
 * Integrations: react-native-safe-area-context
 * Version: 1.1
 */

import React, { useState } from "react";
import { View, Text, StatusBar, ScrollView, TouchableOpacity, FlatList, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

// manual imports
import { COLORS, CONSTANTS, Styles } from "../../../Theme";
import { Statusbar } from "../../Components/StatusBar";
import { CustomNavigation, Tab } from "../../Components/Other";
import { CouponCard, RedemptionHistoryCard } from "../../Components/Cards";
import { RedeemStatusModal } from "../../Components/Modal";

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

    // Function - handling tab
    const _handleTab = (id) => {
        setSelectedTab(id);
    }

    // Function - handling status modal visibility
    const _handleRedeemStatusModal = (status) => {
        setRedeemStatusModalVisible(status);
    }

    // Function - navigating to home
    const _backToHome = () => {
        _handleRedeemStatusModal(false);
        navigation.popToTop();
        navigation.navigate('home');
    }

    return (
        <SafeAreaView style={[Styles.flexOne, Styles.backgroundColorLogoBlue, { paddingBottom: -insets.bottom }]}
            forceInset={CONSTANTS.forceInset}>

            {/* status bar */}
            <Statusbar barStyle={'light-content'}
                backgroundColor={'transparent'} />

            {/* header tab */}
            {/* <View style={[{ height: StatusBar.currentHeight }, Styles.backgroundColorPrimary]} /> */}
            <CustomNavigation title={'Redemption request'} />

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
                                            560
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
                        selectedTab == 1 ? (
                            <FlatList data={COUPONS}
                                bounces={false}
                                overScrollMode={'never'}
                                keyboardShouldPersistTaps={'always'}
                                showsVerticalScrollIndicator={false}
                                keyExtractor={(item, index) => `key_${index}`}
                                ItemSeparatorComponent={() => <View style={[Styles.marginBottom18]} />}
                                renderItem={({ item, index }) => {
                                    return (
                                        <CouponCard data={item}
                                            onPress={() => _handleRedeemStatusModal(true)} />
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
                        onClose={_handleRedeemStatusModal}
                        onHome={_backToHome} />
                )
            }
        </SafeAreaView>
    )
}