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
    const [isPaused, setIsPaused] = useState(false);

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
        console.log('Gift detail for ID:', id);
        let filter_detail = rewardData.offers.filter((item) => item.brand_id == id);
        console.log('filter_detail', JSON.stringify(filter_detail))
        console.log('id:::', id)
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
            console.log(api, 'reward data  ::>', response.data, params);

            if (response.status_code == 200) {
                setRewardData(response.data);
                setAvailablePoints(response?.data?.total_points ?? '-');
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
            console.log(api, 'reward data  ::>', JSON.stringify(response), params);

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

            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps={'always'}
               style={[Styles.fullHeight, Styles.backgroundColorWhite]}
                contentContainerStyle={[Styles.flexGrowOne]}
                overScrollMode={'never'}>

                <View style={[Styles.backgroundColorNavyBlue, Styles.paddingHorizontal16]}>
                    <View style={[Styles.height32, Styles.backgroundColorNavyBlue]} />
                </View>

                <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.borderTopLeftRadius32, Styles.borderTopRightRadius32, Styles.marginTopMinus32, Styles.paddingHorizontal16, Styles.paddingVertical24]}>
                    <View style={[Styles.marginVertical16]}>
                        {
                            (availablePoints != null && availablePoints != undefined && availablePoints != '') && (isPaused != true) &&
                                <View style={[Styles.rowCenter, Styles.alignSelfCenter, Styles.marginBottom16]}>
                                    <Text style={[Styles.fontSize16, Styles.notoSansMedium, Styles.lineHeight17, Styles.colorBlack]}>
                                        {I18n.t('you_have')}
                                    </Text>
                                    {/* <Image source={require('../../../Assets/images/lit.png')}
                                        resizeMode="contain"
                                        style={[Styles.heightWidth16, Styles.marginTopMinus2]} /> */}
                                    <Text style={[Styles.fontSize16, Styles.notoSansMedium, Styles.lineHeight17, Styles.colorLogoRed]}>
                                        {' '}{availablePoints}{' '}
                                    </Text>
                                    <Text style={[Styles.fontSize16, Styles.notoSansMedium, Styles.lineHeight17, Styles.colorBlack]}>
                                        {I18n.t('points_to_redeem')}
                                    </Text>
                                </View>
                        }
                        {
                            (availablePoints != null && availablePoints != undefined && availablePoints != '') && (isPaused != true) &&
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

                    {
                        screenLoading == true ? (
                            <ActivityIndicators />
                        ) :
                            (
                                <>
                                    { isPaused ?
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
                                    : selectedType == 1 ?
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
                                                    <View style={[Styles.paddingTop16]}>
                                                        <GiftCard data={item} onPress={(id) => _handleGiftDetail(id)} />
                                                    </View>
                                                )
                                            }} />
                                    :   
                                        <FlatList data={redeemedData}
                                            bounces={false}
                                            overScrollMode={'never'}
                                            keyboardShouldPersistTaps={'always'}
                                            showsVerticalScrollIndicator={false}
                                            key={'-'}
                                            keyExtractor={(item, index) => `key_${index}`}
                                            ItemSeparatorComponent={() => <View style={[Styles.marginBottom18]} />}
                                            ListEmptyComponent={() => <EmptyList type={1} />}
                                            renderItem={({ item, index }) => {
                                                const is_failed = item.status === 'Failed';
                                                return (
                                                    <View style={[Styles.paddingTop16]}>
                                                       
                                                            <RedeemRewardCard data={item}
                                                                onPress={(id) => _handleRedeemInfo(id)}
                                                                type={2} />
                                             
                                                        {is_failed && (
                                                            <View style={[Styles.borderRadius24, Styles.borderWidth1, Styles.paddingHorizontal8, Styles.paddingVertical4, Styles.backgroundColorLightLogoRed, Styles.borderColorLogoRed, { position: 'absolute', top: 28, left: 16 }]}>
                                                                <Text style={[Styles.fontSize10, Styles.lineHeight14, Styles.notoSansSemiBold, { color: COLOUR.LOGO_RED }]}>
                                                                    {item.status}
                                                                </Text>
                                                            </View>
                                                        )}
                                                    </View>
                                                )
                                            }} />
                                    }
                                </>
                            )
                    }
                </View>
            </ScrollView>
        </SafeAreaView >
    )
}